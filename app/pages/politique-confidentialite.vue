<script setup lang="ts">
import { site } from '~/data/site'

const { t, locale } = useI18n()

useSeoMeta({
  title: () => t('pages.privacy.title'),
  description: () => t('pages.privacy.description', { name: site.name }),
  robots: 'noindex, follow'
})
</script>

<template>
  <div>
    <UiPageHero :eyebrow="t('pages.privacy.eyebrow')" :title="t('pages.privacy.title')" />
    <section class="section">
      <!-- ───────── FRANÇAIS ───────── -->
      <div v-if="locale === 'fr'" class="container legal">
        <h2>Responsable du traitement</h2>
        <p>
          [À COMPLÉTER : nom ou raison sociale], joignable à l'adresse
          <a :href="`mailto:${site.email}`">{{ site.email }}</a>.
        </p>

        <h2>Données collectées</h2>
        <p>
          Via le formulaire de réservation : nom, adresse e-mail, téléphone (facultatif), type et date de l'événement,
          lieu, nombre d'invités, contenu de votre message et langue du site utilisée.
        </p>

        <h2>Finalité et base légale</h2>
        <p>
          Ces données servent uniquement à répondre à votre demande et à établir un devis. Le traitement repose sur
          votre consentement, donné en cochant la case du formulaire.
        </p>

        <h2>Destinataires</h2>
        <p>
          Les données sont destinées exclusivement à {{ site.name }}. Elles transitent par notre prestataire d'envoi
          d'e-mails (Resend) et ne sont jamais vendues ni cédées à des tiers.
        </p>

        <h2>Durée de conservation</h2>
        <p>
          Les demandes sans suite sont conservées au maximum 3 ans après le dernier contact. Les données liées à une
          prestation sont conservées pendant la durée légale applicable aux documents comptables.
        </p>

        <h2>Vos droits</h2>
        <p>
          Vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de portabilité de vos
          données. Pour l'exercer, écrivez à <a :href="`mailto:${site.email}`">{{ site.email }}</a>. Vous pouvez
          également introduire une réclamation auprès de la CNIL (cnil.fr).
        </p>

        <h2>Cookies</h2>
        <p>
          Ce site n'utilise aucun cookie de mesure d'audience ni de publicité. Un seul cookie technique est déposé pour
          mémoriser la langue choisie (français, anglais ou italien) ; il ne nécessite pas de consentement. Si un outil
          de suivi est ajouté par la suite, un bandeau vous demandera votre accord au préalable.
        </p>
      </div>

      <!-- ───────── ENGLISH ───────── -->
      <div v-else-if="locale === 'en'" class="container legal">
        <h2>Data controller</h2>
        <p>
          [À COMPLÉTER : name or company name], who can be reached at
          <a :href="`mailto:${site.email}`">{{ site.email }}</a>.
        </p>

        <h2>Data collected</h2>
        <p>
          Through the booking form: name, email address, phone number (optional), type and date of the event, venue,
          number of guests, the content of your message and the language of the site you used.
        </p>

        <h2>Purpose and legal basis</h2>
        <p>
          This data is used solely to respond to your request and prepare a quote. Processing is based on your consent,
          given by ticking the box on the form.
        </p>

        <h2>Recipients</h2>
        <p>
          The data is intended exclusively for {{ site.name }}. It passes through our email delivery provider (Resend)
          and is never sold or transferred to third parties.
        </p>

        <h2>Retention period</h2>
        <p>
          Requests that do not lead to a booking are kept for a maximum of 3 years after the last contact. Data related
          to a booked service is kept for the legal period applicable to accounting records.
        </p>

        <h2>Your rights</h2>
        <p>
          You have the right to access, rectify, erase, object to and port your data. To exercise these rights, write to
          <a :href="`mailto:${site.email}`">{{ site.email }}</a>. You may also lodge a complaint with the CNIL, the
          French data protection authority (cnil.fr).
        </p>

        <h2>Cookies</h2>
        <p>
          This website uses no analytics or advertising cookies. A single technical cookie is set to remember your
          chosen language (French, English or Italian); it does not require consent. If a tracking tool is added in the
          future, a banner will ask for your consent beforehand.
        </p>

        <p><em>This translation is provided for information purposes; the French version prevails.</em></p>
      </div>

      <!-- ───────── ITALIANO ───────── -->
      <div v-else class="container legal">
        <h2>Titolare del trattamento</h2>
        <p>
          [À COMPLÉTER : nome o ragione sociale], contattabile all’indirizzo
          <a :href="`mailto:${site.email}`">{{ site.email }}</a>.
        </p>

        <h2>Dati raccolti</h2>
        <p>
          Tramite il modulo di prenotazione: nome, indirizzo e-mail, telefono (facoltativo), tipo e data dell’evento,
          location, numero di ospiti, contenuto del messaggio e lingua del sito utilizzata.
        </p>

        <h2>Finalità e base giuridica</h2>
        <p>
          Questi dati servono esclusivamente a rispondere alla tua richiesta e a preparare un preventivo. Il trattamento
          si basa sul tuo consenso, espresso spuntando la casella del modulo.
        </p>

        <h2>Destinatari</h2>
        <p>
          I dati sono destinati esclusivamente a {{ site.name }}. Transitano tramite il nostro fornitore di invio e-mail
          (Resend) e non vengono mai venduti né ceduti a terzi.
        </p>

        <h2>Periodo di conservazione</h2>
        <p>
          Le richieste senza seguito sono conservate per un massimo di 3 anni dall’ultimo contatto. I dati relativi a
          una prestazione sono conservati per la durata prevista dalla legge per i documenti contabili.
        </p>

        <h2>I tuoi diritti</h2>
        <p>
          Hai diritto di accesso, rettifica, cancellazione, opposizione e portabilità dei tuoi dati. Per esercitarli,
          scrivi a <a :href="`mailto:${site.email}`">{{ site.email }}</a>. Puoi inoltre presentare reclamo alla CNIL,
          l’autorità francese per la protezione dei dati (cnil.fr).
        </p>

        <h2>Cookie</h2>
        <p>
          Questo sito non utilizza cookie di analisi né pubblicitari. Viene impostato un solo cookie tecnico per
          ricordare la lingua scelta (francese, inglese o italiano); non richiede consenso. Se in futuro venisse aggiunto
          uno strumento di monitoraggio, un banner ti chiederà prima il consenso.
        </p>

        <p><em>Questa traduzione è fornita a titolo informativo; fa fede la versione francese.</em></p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.legal {
  max-width: 820px;
  color: var(--muted);
}

.legal h2 {
  margin: 48px 0 14px;
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 400;
  font-size: 1.8rem;
  color: var(--cream);
}

.legal h2:first-child {
  margin-top: 0;
}

.legal p {
  margin: 0 0 12px;
}

.legal a {
  color: var(--gold);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
