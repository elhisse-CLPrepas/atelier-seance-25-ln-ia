import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const url = process.argv[2] || 'http://127.0.0.1:4190/';
const publicTest = !new URL(url).hostname.match(/^(127\.0\.0\.1|localhost)$/);
const suffix = publicTest ? 'public' : 'local';
const root = resolve(import.meta.dirname, '..');
const browser = await chromium.launch({headless:true,executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || 'C:/Users/Utilisateur/AppData/Local/ms-playwright/chromium-1248/chrome-win64/chrome.exe'});
const context = await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce',acceptDownloads:true});
const page=await context.newPage();
const checks=[], errors=[], failed=[];
const check=(name,ok)=>{checks.push({name,ok});assert.ok(ok,name)};
page.on('pageerror',error=>errors.push(error.message));
page.on('response',r=>{if(r.status()>=400 && new URL(r.url()).origin===new URL(url).origin)failed.push({url:r.url(),status:r.status()})});
try {
  check('Support HTTP 200',(await page.goto(url+'#demonstration')).status()===200);
  check('Onze rubriques préservées',await page.locator('.section-index li').count()===11);
  check('Cas réel présenté',(await page.locator('#demonstration').innerText()).includes('P08'));
  check('Lien Pages autonome exact',await page.locator('[data-demo-pages]').getAttribute('href')==='https://elhisse-clprepas.github.io/demonstration-challenge-automne-s25/');
  const iframe=page.locator('.real-demo-frame');await iframe.scrollIntoViewIfNeeded();
  const frame=await (await iframe.elementHandle()).contentFrame();
  await frame.locator('.proof').last().waitFor({state:'attached'});
  check('Démonstration locale dans le support',new URL(frame.url()).origin===new URL(url).origin&&frame.url().includes('/demonstration-reelle/'));
  check('Quatorze vues intégrées',await frame.locator('.slide').count()===14);
  check('Dix preuves intégrées',await frame.locator('.proof').count()===10);
  await frame.locator('nav a[href="#preuves"]').click();
  for(const id of ['P08','P09','P10']) {
    await frame.locator('.proof[data-proof="'+id+'"]').click();
    check(id+' : source consultable dans le cadre',await frame.locator('#source-dialog').evaluate(d=>d.open));
    await frame.locator('#source-dialog').press('Escape');
  }
  await frame.locator('nav a[href="#productions-github"]').click();
  check('Avant/après réel intégré',(await frame.locator('#productions-github').innerText()).includes('12bd928'));
  await frame.locator('nav a[href="#algorithme"]').click();await frame.locator('#candidate').selectOption('P09');
  check('Algorithme intégré fonctionnel',(await frame.locator('#decision').innerText()).includes('P09'));
  await page.locator('#demonstration').screenshot({path:resolve(root,'rapports/s25-integration-'+suffix+'.png')});
  for(const details of await page.locator('[data-pilotage]').all()) {
    await details.locator('summary').click();
        check('Document lisible '+await details.locator('summary').innerText(),(await details.locator('code').innerText()).length>1000);
    const source=await details.locator('code').innerText();
    const resource=await page.request.get(new URL(await details.locator('a[download]').getAttribute('href'),page.url()).href);
    check('Téléchargement conforme au texte affiché',resource.status()===200&&(await resource.text())===source);
    const pending=page.waitForEvent('download');await details.locator('a[download]').click();const download=await pending;
    check('Fichier Markdown effectivement téléchargé',download.suggestedFilename().endsWith('.md'));
    await details.locator('[data-copy]').click();
    check('Commande copier traitée',(await details.locator('[role="status"]').innerText()).length>0);
    await details.locator('summary').click();
  }
  await page.locator('[data-projection]').click();check('Projection du support',await page.locator('html').evaluate(e=>e.classList.contains('is-projection')));await page.locator('[data-projection]').click();
  await page.setViewportSize({width:390,height:844});await page.locator('#demonstration').scrollIntoViewIfNeeded();
  check('Support mobile sans débordement',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  check('Cadre mobile sans débordement',await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:resolve(root,'rapports/s25-integration-mobile-'+suffix+'.png')});
  check('Aucune exception JavaScript',errors.length===0);check('Aucune ressource en erreur',failed.length===0);
  await mkdir(resolve(root,'rapports'),{recursive:true});
  const report={date:new Date().toISOString(),url,resultat:'CONFORME',checks,errors,failed,browser:browser.version(),limite:'Chromium isolé, bureau et mobile simulé ; aucun appareil physique ni lecteur écran testé.'};
  await writeFile(resolve(root,'rapports/recette-integration-'+suffix+'.json'),JSON.stringify(report,null,2)+'\n');
  console.log(checks.length+' contrôles réussis ('+suffix+').');
} finally {await browser.close()}
