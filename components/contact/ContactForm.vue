<script setup lang="ts">
import { contactSubjects } from '~/data/contact'
import { products } from '~/data/products'

/**
 * İletişim formu.
 *
 * Doğrulama iki yerde: burada (anında geri bildirim) ve server/api/iletisim.post.ts
 * içinde (gerçek kapı — istemci doğrulaması atlanabilir).
 *
 * Spam koruması: gizli `website` alanı (bot doldurur) + formun açılma zamanı
 * (3 saniyeden hızlı gönderim bot sayılır). CAPTCHA yok, kullanıcıyı yormuyor.
 */

const { t, locale } = useI18n()
const { productName } = useProductText()
const localePath = useLocalePath()

const form = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  location: '',
  subject: '',
  stone: '',
  message: '',
  consent: false,
  website: '',
})

const errors = ref<Record<string, string>>({})
const state = ref<'idle' | 'sending' | 'sent'>('idle')
const formError = ref('')
const startedAt = ref(0)

onMounted(() => (startedAt.value = Date.now()))

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

function validate(): boolean {
  const next: Record<string, string> = {}

  if (form.name.trim().length < 2) next.name = 'required'
  if (!EMAIL_RE.test(form.email.trim())) next.email = 'email'
  if (!form.subject) next.subject = 'required'
  if (form.message.trim().length < 10) next.message = 'required'
  if (!form.consent) next.consent = 'required'

  errors.value = next
  return Object.keys(next).length === 0
}

async function submit() {
  formError.value = ''
  if (!validate()) return

  state.value = 'sending'

  try {
    await $fetch('/api/iletisim', {
      method: 'POST',
      body: { ...form, startedAt: startedAt.value, lang: locale.value },
    })
    state.value = 'sent'
  } catch (error: unknown) {
    state.value = 'idle'

    const status = (error as { statusCode?: number })?.statusCode
    const serverErrors = (error as { data?: { data?: { errors?: Record<string, string> } } })
      ?.data?.data?.errors

    if (status === 422 && serverErrors) {
      errors.value = serverErrors
    } else if (status === 429) {
      formError.value = t('contact.errors.ratelimit')
    } else if (status === 503) {
      formError.value = t('contact.errors.unconfigured')
    } else if (!status) {
      formError.value = t('contact.errors.network')
    } else {
      formError.value = t('contact.errors.server')
    }
  }
}

function reset() {
  Object.assign(form, {
    name: '', company: '', email: '', phone: '', location: '',
    subject: '', stone: '', message: '', consent: false, website: '',
  })
  errors.value = {}
  formError.value = ''
  state.value = 'idle'
  startedAt.value = Date.now()
}

/** alan hatası varsa mesajını çevir */
const errorText = (field: string) =>
  errors.value[field] ? t(`contact.errors.${errors.value[field]}`) : ''
</script>

<template>
  <!-- ── gönderildi ekranı ────────────────────────────────────── -->
  <div v-if="state === 'sent'" class="sent">
    <iconify-icon icon="lucide:check" class="sent-icon" />
    <h3>{{ t('contact.success.title') }}</h3>
    <p>{{ t('contact.success.body') }}</p>
    <button type="button" class="btn btn-sec" @click="reset">
      {{ t('contact.success.again') }}
      <span class="arw" aria-hidden="true">→</span>
    </button>
  </div>

  <!-- ── form ─────────────────────────────────────────────────── -->
  <form v-else class="form" novalidate @submit.prevent="submit">
    <!-- bot tuzağı: ekran okuyucudan da gizli, insan görmez -->
    <div class="honeypot" aria-hidden="true">
      <label for="website">{{ t('contact.form.honeypotLabel') }}</label>
      <input id="website" v-model="form.website" type="text" tabindex="-1" autocomplete="off">
    </div>

    <div class="row">
      <div class="field">
        <label for="name">
          {{ t('contact.form.name') }} <span class="req" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          autocomplete="name"
          :class="{ invalid: errors.name }"
          :aria-invalid="Boolean(errors.name)"
          :aria-describedby="errors.name ? 'name-err' : undefined"
        >
        <span v-if="errors.name" id="name-err" class="mono err">{{ errorText('name') }}</span>
      </div>

      <div class="field">
        <label for="company">
          {{ t('contact.form.company') }}
          <span class="mono opt">{{ t('contact.form.optional') }}</span>
        </label>
        <input id="company" v-model="form.company" type="text" autocomplete="organization">
      </div>
    </div>

    <div class="row">
      <div class="field">
        <label for="email">
          {{ t('contact.form.email') }} <span class="req" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          autocomplete="email"
          :class="{ invalid: errors.email }"
          :aria-invalid="Boolean(errors.email)"
          :aria-describedby="errors.email ? 'email-err' : undefined"
        >
        <span v-if="errors.email" id="email-err" class="mono err">{{ errorText('email') }}</span>
      </div>

      <div class="field">
        <label for="phone">
          {{ t('contact.form.phone') }}
          <span class="mono opt">{{ t('contact.form.optional') }}</span>
        </label>
        <input id="phone" v-model="form.phone" type="tel" autocomplete="tel">
      </div>
    </div>

    <div class="row">
      <div class="field">
        <label for="location">
          {{ t('contact.form.location') }}
          <span class="mono opt">{{ t('contact.form.optional') }}</span>
        </label>
        <input id="location" v-model="form.location" type="text" autocomplete="address-level2">
      </div>

      <div class="field">
        <label for="subject">
          {{ t('contact.form.subject') }} <span class="req" aria-hidden="true">*</span>
        </label>
        <div class="select-wrap">
          <select
            id="subject"
            v-model="form.subject"
            :class="{ invalid: errors.subject }"
            :aria-invalid="Boolean(errors.subject)"
          >
            <option value="" disabled>{{ t('contact.form.subjectPlaceholder') }}</option>
            <option v-for="item in contactSubjects" :key="item" :value="item">
              {{ t(`contact.subjects.${item}`) }}
            </option>
          </select>
          <span class="chev" aria-hidden="true">
            <iconify-icon icon="lucide:chevron-down" />
          </span>
        </div>
        <span v-if="errors.subject" class="mono err">{{ errorText('subject') }}</span>
      </div>
    </div>

    <div class="field">
      <label for="stone">
        {{ t('contact.form.stone') }}
        <span class="mono opt">{{ t('contact.form.optional') }}</span>
      </label>
      <div class="select-wrap">
        <select id="stone" v-model="form.stone">
          <option value="">{{ t('contact.form.stonePlaceholder') }}</option>
          <option v-for="item in products" :key="item.slug" :value="item.slug">
            {{ productName(item) }}
          </option>
        </select>
        <span class="chev" aria-hidden="true">
          <iconify-icon icon="lucide:chevron-down" />
        </span>
      </div>
    </div>

    <div class="field">
      <label for="message">
        {{ t('contact.form.message') }} <span class="req" aria-hidden="true">*</span>
      </label>
      <textarea
        id="message"
        v-model="form.message"
        rows="6"
        :class="{ invalid: errors.message }"
        :aria-invalid="Boolean(errors.message)"
        :aria-describedby="errors.message ? 'message-err' : 'message-hint'"
      />
      <span v-if="errors.message" id="message-err" class="mono err">
        {{ errorText('message') }}
      </span>
      <span v-else id="message-hint" class="mono hint">{{ t('contact.form.messageHint') }}</span>
    </div>

    <!-- KVKK onayı — /privacy sayfası henüz yok, metin eklenince bağlanacak -->
    <div class="field consent-field">
      <label class="consent">
        <input
          v-model="form.consent"
          type="checkbox"
          :aria-invalid="Boolean(errors.consent)"
        >
        <span>
          {{ t('contact.form.consent') }}
          <NuxtLink :to="localePath('/privacy')" class="consent-link">
            {{ t('contact.form.consentLink') }}
          </NuxtLink>
        </span>
      </label>
      <span v-if="errors.consent" class="mono err">{{ errorText('consent') }}</span>
    </div>

    <p v-if="formError" class="form-error" role="alert">
      <iconify-icon icon="lucide:alert-triangle" />
      {{ formError }}
    </p>

    <button type="submit" class="btn btn-pri submit" :disabled="state === 'sending'">
      {{ state === 'sending' ? t('contact.form.sending') : t('contact.form.submit') }}
      <span v-if="state !== 'sending'" class="arw" aria-hidden="true">→</span>
    </button>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

/* bot tuzağı: display:none bazı botlar tarafından anlaşılıyor,
   bu yüzden ekran dışına taşıyoruz */
.honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-size: 0.8125rem;
  color: var(--text-1);
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.req {
  color: var(--bronze-400);
}

.opt {
  color: var(--text-2);
  font-size: 0.6rem;
}

input[type='text'],
input[type='email'],
input[type='tel'],
select,
textarea {
  width: 100%;
  background: var(--ink-700);
  border: 1px solid var(--hairline-strong);
  border-radius: 2px;
  color: var(--text-0);
  font: inherit;
  font-size: 0.9375rem;
  padding: 0.8rem 1rem;
  transition: border-color 0.25s var(--ease-out);
}

textarea {
  resize: vertical;
  min-height: 7rem;
  line-height: 1.6;
}

input:hover,
select:hover,
textarea:hover {
  border-color: rgba(255, 255, 255, 0.28);
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--bronze-400);
}

input.invalid,
select.invalid,
textarea.invalid {
  border-color: #b4675f;
}

.select-wrap {
  position: relative;
  display: flex;
}

select {
  appearance: none;
  cursor: pointer;
  padding-right: 2.5rem;
}

/* açılan liste tarayıcının kendi arayüzü — koyu zeminde okunur kalsın */
option {
  background: var(--ink-700);
  color: var(--text-0);
}

.chev {
  position: absolute;
  right: 0.9rem;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: var(--text-2);
  display: flex;
}

.err {
  color: #d08a82;
  letter-spacing: 0.08em;
}

.hint {
  color: var(--text-2);
  line-height: 1.6;
  letter-spacing: 0.08em;
}

/* ── onay kutusu ────────────────────────────────────────────── */

.consent-field {
  margin-top: 0.25rem;
}

.consent {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  cursor: pointer;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--text-1);
}

.consent input {
  appearance: none;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  margin-top: 0.15rem;
  border: 1px solid var(--hairline-strong);
  border-radius: 2px;
  background: var(--ink-700);
  cursor: pointer;
  position: relative;
  transition: all 0.25s var(--ease-out);
}

.consent input:checked {
  background: var(--grad);
  border-color: transparent;
}

.consent input:checked::after {
  content: '';
  position: absolute;
  inset: 0;
  /* onay işareti: iki kenarlı döndürülmüş kutu */
  border-left: 2px solid var(--ink-900);
  border-bottom: 2px solid var(--ink-900);
  width: 10px;
  height: 6px;
  margin: 4px auto auto 3px;
  transform: rotate(-45deg);
}

.consent-link {
  color: var(--bronze-400);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.consent-link:hover {
  color: var(--text-0);
}

/* ── genel hata + gönder ────────────────────────────────────── */

.form-error {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.9rem 1rem;
  border: 1px solid rgba(180, 103, 95, 0.5);
  border-radius: 2px;
  background: rgba(180, 103, 95, 0.1);
  color: #d9a39c;
  font-size: 0.9rem;
}

.submit {
  align-self: flex-start;
  margin-top: 0.5rem;
}

.submit:disabled {
  opacity: 0.6;
  cursor: wait;
  transform: none;
  box-shadow: none;
}

/* ── gönderildi ekranı ──────────────────────────────────────── */

.sent {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  padding: clamp(2rem, 5vw, 3rem);
  border: 1px solid var(--hairline-strong);
  border-radius: 2px;
  background: var(--ink-700);
}

.sent-icon {
  font-size: 2rem;
  color: var(--success);
}

.sent h3 {
  font-size: 1.5rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
}

.sent p {
  line-height: 1.7;
  max-width: 52ch;
}

@media (max-width: 768px) {
  .row {
    grid-template-columns: 1fr;
  }

  .submit {
    align-self: stretch;
    justify-content: center;
  }
}
</style>
