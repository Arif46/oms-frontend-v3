<template>
  <section>
    <main-layout>
      <div class="breadcrumb-wrapper mb-3">
        <span class="text-secondary text-bold-600">CRM <i class='bx bxs-right-arrow-alt'></i></span>
        <span class="text-primary"><router-link to="/email/email-list">Email Templates</router-link><i class='bx bxs-right-arrow-alt'></i></span>
        <span class="text-dark">{{ form.template.id ? 'Edit' : 'Add New' }} Email Template</span>
      </div>

      <div class="card" style="background:#EFEFEF;padding:20px">
        <div class="row">
          <div class="col-md-6">
            <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2">Email Template</h5>
          </div>
          <div class="col-md-6 card-body text-right">
            <router-link to="/email/email-list" class="btn btn-label-secondary btn-sm btn-sm-custom" style="margin-right: 13px;">
              <i class="fa fa-list"></i> List
            </router-link>
          </div>
        </div>

        <div class="card-body email-template-form" style="background:#fff;border-radius:10px">
          <div class="form-row">
            <div class="col-md-4 form-group mb-2">
              <label>Template Name</label>
              <input type="text" class="form-control" v-model="form.template.temp_name" placeholder="e.g., Welcome Email">
            </div>
            <div class="col-md-8 form-group mb-2">
              <label>Subject</label>
              <input type="text" class="form-control" v-model="form.template.subject" placeholder="e.g., Welcome to Our Service">
            </div>
          </div>

          <!-- Details (header/body/footer) -->
          <div class="row mt-2">
            <div class="col-12">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <h6 class="mb-0">Template Parts</h6>
                <div>
                  <button class="btn btn-sm btn-outline-primary mr-2" @click="addBody()">Add Body</button>
                  <button class="btn btn-sm btn-outline-secondary mr-2" @click="addHeader()" :disabled="hasType('header')">Add Header</button>
                  <button class="btn btn-sm btn-outline-secondary" @click="addFooter()" :disabled="hasType('footer')">Add Footer</button>
                </div>
              </div>

              <div v-for="(d, idx) in form.details" :key="d._k" class="border rounded p-2 mb-2">
                <div class="form-row">
                  <div class="col-md-3 mb-2">
                    <label>Type</label>
                    <select class="form-control"
                            v-model="d.content_type"
                            @focus="d._prevType = d.content_type">
                      <option value="header" :disabled="hasType('header') && d.content_type !== 'header'">header</option>
                      <option value="body">body</option>
                      <option value="footer" :disabled="hasType('footer') && d.content_type !== 'footer'">footer</option>
                    </select>
                    <small v-if="d.content_type !== 'body'" class="text-muted d-block mt-1">Only one {{ d.content_type }} allowed</small>
                  </div>

                  <div class="col-md-9 mb-2">
                    <label>Content</label>
                    <quill-editor
                      v-model="d.content"
                      :options="quillOptions"
                      :placeholder="`Write ${d.content_type} content…`"
                    />
                  </div>
                </div>

                <div class="text-right">
                  <button class="btn btn-sm btn-outline-danger" @click="removeDetail(idx)">Remove</button>
                </div>
              </div>

              <!-- Quick helpers -->
              <div class="mt-2">
                <button class="btn btn-xs btn-light mr-1" @click="ensureDefaultParts">Ensure Header/Body/Footer</button>
                <button class="btn btn-xs btn-light" @click="clearEmptyParts">Remove Empty Parts</button>
              </div>
            </div>
          </div>

          <div class="row mt-3">
            <div class="col form-group mb-1 text-right">
              <button class="btn btn-sm btn-sm-custom btn-light mr-2" @click="go_to('/email/email-list')">Go Back</button>
              <button class="btn btn-sm btn-sm-custom btn-label-secondary" @click="save_email_template()">
                {{ form.template.id ? 'Update' : 'Save' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../Partials/MainLayout.vue';

import { quillEditor } from 'vue-quill-editor'
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'
import 'quill/dist/quill.bubble.css'

export default {
  name: 'EmailTemplateAddEdit',
  components: { MainLayout, quillEditor  },
  data() {
    return {
      info: {
        form_data: new FormData()
      },
      form: {
        template: {
          id: null,
          company_id: null,
          temp_name: '',
          subject: '',
          status: 1
        },
        details: [
          { content_type: 'header', content: '' },
          { content_type: 'body',   content: '' },
          { content_type: 'footer', content: '' },
        ],
      },
      quillOptions: {
        theme: 'snow',
        modules: {
          toolbar: {
            container: [
              ['bold', 'italic', 'underline', 'strike'],
              ['blockquote', 'code-block'],
              [{ 'header': 1 }, { 'header': 2 }],
              [{ 'list': 'ordered' }, { 'list': 'bullet' }],
              [{ 'script': 'sub' }, { 'script': 'super' }],
              [{ 'indent': '-1' }, { 'indent': '+1' }],
              [{ 'direction': 'rtl' }],
              [{ 'size': ['small', false, 'large', 'huge'] }],
              [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
              [{ 'color': [] }, { 'background': [] }],
              [{ 'font': [] }],
              [{ 'align': [] }],
              ['clean'],
              ['link', 'image', 'video']
            ],
            handlers: {
              image: function () {
                const input = document.createElement('input')
                input.setAttribute('type', 'file')
                input.setAttribute('accept', 'image/*')
                input.click()

                input.onchange = () => {
                  const file = input.files[0]
                  const reader = new FileReader()
                  reader.onload = (e) => {
                    const range = this.quill.getSelection()
                    this.quill.insertEmbed(range.index, 'image', e.target.result)
                  }
                  reader.readAsDataURL(file)
                }
              }
            }

          }
        }
      }

    }
  },
  methods: {
    go_to(path) { this.$router.push(path); },

    set_template_id() {
      const hashed_id = this.$route.params.id;
      this.form.template.id = hashed_id ? this.hash_id(hashed_id, false)[0] : null;
    },

    async init_data() {
      const ref = this; const jq = ref.jq();
      ref.wait_me('.email-template-form');
      const url = ref.apiUrl('api/v1/client/ajax/email_template_add_edit_init_data');

      try {
        const res = await jq.get(url, { template_id: ref.form.template.id });
        if (res.data && res.data.template) {
          ref.form.template = {
            id: res.data.template.id || null,
            company_id: res.data.template.company_id || null,
            temp_name: res.data.template.temp_name || '',
            subject: res.data.template.subject || '',
            status: typeof res.data.template.status !== 'undefined' ? Number(res.data.template.status) : 1
          };
          ref.form.details = (res.data.template.details || []).map((x, i) => ({
            _k: `${i}-${Date.now()}`,
            content_type: x.content_type || 'body',
            content: x.content || ''
          }));
          ref.normalizeParts(); // ✅ enforce header/footer uniqueness on load
          if (!ref.form.details.length) ref.ensureDefaultParts();
        } else {
          ref.reset_forms(); // create mode
        }
      } catch (e) {
        ref.alert(ref.err_msg(e), 'error');
      } finally {
        ref.wait_me('.email-template-form', 'hide');
      }
    },

    reset_forms() {
      this.info.form_data = new FormData();
      this.form.template = { id: null, company_id: null, temp_name: '', subject: '', status: 1 };
      // Default: header + one body + footer
      this.form.details = [
        { _k: `k-header-${Date.now()}`, content_type: 'header', content: '' },
        { _k: `k-body-${Date.now()}`, content_type: 'body', content: '' },
        { _k: `k-footer-${Date.now()}`, content_type: 'footer', content: '' }
      ];
    },

    // ---------- Enforcers & helpers ----------
    hasType(t) {
      return this.form.details.some(d => d.content_type === t);
    },
    addBody() {
      this.form.details.push({ _k: `k-body-${Math.random().toString(36).slice(2)}`, content_type: 'body', content: '' });
    },
    addHeader() {
      if (!this.hasType('header')) {
        this.form.details.unshift({ _k: `k-header-${Math.random().toString(36).slice(2)}`, content_type: 'header', content: '' });
      }
    },
    addFooter() {
      if (!this.hasType('footer')) {
        this.form.details.push({ _k: `k-footer-${Math.random().toString(36).slice(2)}`, content_type: 'footer', content: '' });
      }
    },
    removeDetail(idx) {
      this.form.details.splice(idx, 1);
    },
    ensureDefaultParts() {
      // Ensure exactly one header/footer, at least one body
      if (!this.hasType('header')) this.addHeader();
      if (!this.form.details.some(d => d.content_type === 'body')) this.addBody();
      if (!this.hasType('footer')) this.addFooter();
      this.normalizeParts();
    },
    clearEmptyParts() {
      // Keep header/footer even if empty; remove empty bodies only
      this.form.details = this.form.details.filter(d => {
        if (d.content_type === 'body') {
          return (d.content || '').trim().length > 0;
        }
        return true; // keep header/footer
      });
      if (!this.form.details.some(d => d.content_type === 'body')) this.addBody();
    },
    normalizeParts() {
      // Enforce: max one header, max one footer; bodies can be many
      let seenHeader = false;
      let seenFooter = false;
      this.form.details = this.form.details.map(d => {
        if (d.content_type === 'header') {
          if (seenHeader) return { ...d, content_type: 'body' };
          seenHeader = true; return d;
        }
        if (d.content_type === 'footer') {
          if (seenFooter) return { ...d, content_type: 'body' };
          seenFooter = true; return d;
        }
        return d;
      });
    },

    countParts() {
      const counts = { header: 0, body: 0, footer: 0 };
      for (const d of this.form.details) {
        if (d.content_type in counts) counts[d.content_type]++;
      }
      return counts;
    },
    validateParts() {
      // Collapse accidental duplicates to what they are (don’t convert to body here)
      // We want to *block* save if structure isn’t correct.
      const { header, body, footer } = this.countParts();

      const errs = [];
      if (header === 0) errs.push('Add a Header section.');
      if (header > 1) errs.push('Only one Header is allowed.');
      if (body === 0)   errs.push('Add at least one Body section.');
      if (footer === 0) errs.push('Add a Footer section.');
      if (footer > 1) errs.push('Only one Footer is allowed.');

      // OPTIONAL: require at least one non-empty body block
      // const anyBodyHasContent = this.form.details.some(d => d.content_type === 'body' && (d.content || '').trim().length > 0);
      // if (!anyBodyHasContent) errs.push('At least one Body must have content.');

      return { ok: errs.length === 0, errs };
    },

    async save_email_template() {
      const jq = this.jq();
      this.normalizeParts();


      // Validate structure
      const { ok, errs } = this.validateParts();
      if (!ok) {
        this.alert(errs.join('\n'), 'error');
        return;
      }

      if (!this.form.template.temp_name || !this.form.template.subject) {
        this.alert('Template Name and Subject are required.', 'error');
        return;
      }
      
      await this.$nextTick();

      const payload = {
        id: this.form.template.id,
        temp_name: this.form.template.temp_name,
        subject: this.form.template.subject,
        status: this.form.template.status,
        details: this.form.details.map(d => ({
          content_type: d.content_type,
          content: d.content
        })),
      };

      this.wait_me('.email-template-form');
      try {
        const res = await jq.ajax({
          url: this.apiUrl('api/v1/client/ajax/save_update_email_template'),
          method: 'POST',
          data: JSON.stringify(payload),
          contentType: 'application/json; charset=UTF-8',
          processData: false,
        });
        this.alert(res.msg || 'Template saved.');
        this.$router.push('/email/email-list');
      } catch (e) {
        this.alert(this.err_msg(e), 'error');
      } finally {
        this.wait_me('.email-template-form', 'hide');
      }
    }
  },

  created() {
    this.setup_urls();
    this.set_template_id();
  },
  mounted() {
    if (this.form.template.id) this.init_data(); else this.reset_forms();

     this.quillOptions.bounds = document.body;
  }
}
</script>

<style scoped>
/* Make the editor taller */
::v-deep .ql-editor { min-height: 220px; }
::v-deep .save-button {
  display: none !important;
}
</style>


<!-- quillOptions: {
  theme: 'snow',
  modules: {
    toolbar: {
      container: [
        [{ header: [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image'],   // ✅ add image button
        ['clean']
      ],
      handlers: {
        image: function () {
          // custom image upload handler
          const input = document.createElement('input')
          input.setAttribute('type', 'file')
          input.setAttribute('accept', 'image/*')
          input.click()

          input.onchange = async () => {
            const file = input.files[0]
            if (file) {
              // --- upload to your API ---
              const formData = new FormData()
              formData.append('file', file)

              try {
                const res = await fetch('/api/upload', {  // <-- replace with your upload API
                  method: 'POST',
                  body: formData
                })
                const data = await res.json()

                const range = this.quill.getSelection()
                this.quill.insertEmbed(range.index, 'image', data.url) // <-- server must return {url: "..."}
              } catch (e) {
                console.error('Upload failed', e)
              }
            }
          }
        }
      }
    }
  }
} -->
