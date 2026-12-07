import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { AdMob, RewardAdPluginEvents, AdmobConsentStatus } from '@capacitor-community/admob';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';
import { PushNotifications } from '@capacitor/push-notifications';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Share } from '@capacitor/share';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { SocialLogin } from '@capgo/capacitor-social-login';

export const CONFIG = __CONFIG__;

export async function iniciar({ atras }) {
  try {
    await StatusBar.setOverlaysWebView({ overlay: false });
    await StatusBar.setBackgroundColor({ color: '#f4e9dc' });
    await StatusBar.setStyle({ style: Style.Light });
  } catch (e) {}
  App.addListener('backButton', () => {
    let gestionado = false;
    try {
      gestionado = atras();
    } catch (e) {}
    if (!gestionado) App.minimizeApp();
  });
  App.addListener('appStateChange', ({ isActive }) => {
    window.dispatchEvent(new CustomEvent(isActive ? 'app-activa' : 'app-pausa'));
  });
}

export function ocultarSplash() {
  SplashScreen.hide({ fadeOutDuration: 250 }).catch(() => {});
}

let admobListo = null;
let anuncioCargado = false;
let puedePedirAnuncios = false;
let privacidadNecesaria = false;

export function prepararAnuncios() {
  if (admobListo) return admobListo;
  admobListo = (async () => {
    try {
      let info = await AdMob.requestConsentInfo();
      if (info.status === AdmobConsentStatus.REQUIRED && info.isConsentFormAvailable) info = await AdMob.showConsentForm();
      puedePedirAnuncios = info.canRequestAds !== false;
      privacidadNecesaria = info.privacyOptionsRequirementStatus === 'REQUIRED';
    } catch (e) {
      puedePedirAnuncios = true;
    }
    if (!puedePedirAnuncios) return false;
    await AdMob.initialize({ initializeForTesting: !!CONFIG.admobPruebas });
    cargarAnuncio();
    return true;
  })().catch(() => false);
  return admobListo;
}

async function cargarAnuncio() {
  if (anuncioCargado) return true;
  try {
    await AdMob.prepareRewardVideoAd({ adId: CONFIG.admobRecompensa, isTesting: !!CONFIG.admobPruebas });
    anuncioCargado = true;
  } catch (e) {
    anuncioCargado = false;
  }
  return anuncioCargado;
}

export async function verAnuncio() {
  if (!(await prepararAnuncios())) return { ok: false, motivo: 'consentimiento' };
  if (!(await cargarAnuncio())) return { ok: false, motivo: 'sin-anuncio' };
  return new Promise(resolve => {
    let premio = false;
    const manejadores = [];
    const terminar = motivo => {
      manejadores.forEach(h => h.then(x => x.remove()).catch(() => {}));
      anuncioCargado = false;
      setTimeout(cargarAnuncio, 500);
      resolve({ ok: premio, motivo });
    };
    manejadores.push(AdMob.addListener(RewardAdPluginEvents.Rewarded, () => { premio = true; }));
    manejadores.push(AdMob.addListener(RewardAdPluginEvents.Dismissed, () => terminar(premio ? 'visto' : 'cerrado')));
    manejadores.push(AdMob.addListener(RewardAdPluginEvents.FailedToShow, () => terminar('error')));
    AdMob.showRewardVideoAd().catch(() => terminar('error'));
  });
}

export function hayOpcionesPrivacidad() {
  return privacidadNecesaria;
}

export async function opcionesPrivacidad() {
  await prepararAnuncios();
  await AdMob.showPrivacyOptionsForm();
}

export async function comprasDisponibles() {
  try {
    const r = await NativePurchases.isBillingSupported();
    return !!r.isBillingSupported;
  } catch (e) {
    return false;
  }
}

export async function precios() {
  try {
    const { products } = await NativePurchases.getProducts({ productIdentifiers: CONFIG.packs, productType: PURCHASE_TYPE.INAPP });
    const out = {};
    for (const p of products || []) out[p.identifier] = p.priceString;
    return out;
  } catch (e) {
    return {};
  }
}

export async function comprar(id) {
  try {
    const t = await NativePurchases.purchaseProduct({ productIdentifier: id, productType: PURCHASE_TYPE.INAPP, isConsumable: true });
    return { ok: true, token: t.purchaseToken || t.transactionId };
  } catch (e) {
    const m = String((e && (e.code || e.message)) || '').toLowerCase();
    return { ok: false, motivo: m.includes('cancel') ? 'cancelado' : 'error' };
  }
}

let tokenPush = null;

export function pushDisponible() {
  return !!CONFIG.push;
}

export async function activarPush() {
  if (!CONFIG.push) throw new Error('no-soportado');
  const p = await PushNotifications.requestPermissions();
  if (p.receive !== 'granted') throw new Error('denegado');
  try {
    await PushNotifications.createChannel({ id: 'avisos', name: 'Avisos de la casa', importance: 4, visibility: 1 });
  } catch (e) {}
  if (tokenPush) return tokenPush;
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('sin-token')), 15000);
    PushNotifications.addListener('registration', r => {
      clearTimeout(t);
      tokenPush = r.value;
      resolve(r.value);
    });
    PushNotifications.addListener('registrationError', () => {
      clearTimeout(t);
      reject(new Error('registro'));
    });
    PushNotifications.register().catch(reject);
  });
}

export async function permisoPush() {
  if (!CONFIG.push) return false;
  try {
    return (await PushNotifications.checkPermissions()).receive === 'granted';
  } catch (e) {
    return false;
  }
}

export async function quitarPush() {
  if (!CONFIG.push) return;
  try {
    await PushNotifications.unregister();
  } catch (e) {}
  tokenPush = null;
}

let idLocal = 1;

export async function avisoLocal(titulo, texto) {
  try {
    const p = await LocalNotifications.checkPermissions();
    if (p.display !== 'granted') return;
    await LocalNotifications.schedule({ notifications: [{ id: idLocal++, title: titulo, body: texto, channelId: CONFIG.push ? 'avisos' : undefined }] });
  } catch (e) {}
}

export async function compartir(texto) {
  try {
    await Share.share({ text: texto, dialogTitle: 'Our Place' });
  } catch (e) {}
}

export async function compartirArchivo(nombre, texto) {
  try {
    const r = await Filesystem.writeFile({ path: nombre, data: texto, directory: Directory.Cache, encoding: Encoding.UTF8 });
    await Share.share({ title: nombre, files: [r.uri], dialogTitle: 'Guardar copia de Our Place' });
    return true;
  } catch (e) {
    return false;
  }
}

let googleListo = null;

function iniciarGoogle(webClientId) {
  if (!googleListo) googleListo = SocialLogin.initialize({ google: { webClientId } }).catch(e => { googleListo = null; throw e; });
  return googleListo;
}

export async function loginGoogle(nonceHash, webClientId) {
  await iniciarGoogle(webClientId);
  const r = await SocialLogin.login({ provider: 'google', options: { nonce: nonceHash, forcePrompt: true } });
  return r && r.result && r.result.idToken;
}

export async function salirGoogle() {
  if (!googleListo) return;
  try {
    await SocialLogin.logout({ provider: 'google' });
  } catch (e) {}
}

export function abrirFuera(url) {
  window.open(url, '_system');
}
