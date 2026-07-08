<template>
  <section>
    <main-layout>
      <div class="py-1 breadcrumb-wrapper mb-3">
        <span class="text-secondary text-bold-600">CRM <i class='bx bxs-right-arrow-alt'></i></span>
        <span class="text-primary"><router-link to="/settings/email-templates">Email Templates</router-link><i class='bx bxs-right-arrow-alt'></i></span>
        <span class="text-dark">Email Template Details</span>
      </div>

      <div class="card" style="background:#EFEFEF;padding:20px">
        <div class="row">
          <div class="col-md-6">
            <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2">Email Template Details</h5>
          </div>
          <div class="col-md-6 card-body text-right">
            <router-link to="/email/email-list" class="btn btn-label-secondary btn-sm btn-sm-custom" style="margin-right: 13px;">
              <i class="fa fa-list"></i> Back to List
            </router-link>
          </div>
        </div>

        <div class="card-body" style="background:#fff;border-radius:10px">
          <div class="form-row mb-3">
            <div class="col-md-4">
              <label class="font-weight-bold">Template Name</label>
              <div>{{ template.temp_name }}</div>
            </div>
            <div class="col-md-8">
              <label class="font-weight-bold">Subject</label>
              <div>{{ template.subject }}</div>
            </div>
          </div>

          <!-- Details (header/body/footer) -->
          <div v-for="(d, idx) in details" :key="d._k" class="border rounded p-2 mb-2">
            <div class="mb-1 font-weight-bold text-capitalize">{{ d.content_type }}</div>
            <div v-html="d.content" class="ql-editor ql-snow" style="background:#f8f8f8;min-height:120px;"></div>
          </div>

        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../Partials/MainLayout.vue';

export default {
  name: 'EmailTemplateDetails',
  components: { MainLayout },
  data() {
    return {
      template: {
        temp_name: '',
        subject: ''
      },
      details: []
    }
  },
    methods: {
        set_template_id() {
            const hashed_id = this.$route.params.id;
            this.template.id = hashed_id ? this.hash_id(hashed_id, false)[0] : null;
        },
        async fetchData() {
            const jq = this.jq();
            const template_id = this.template.id
            const url = this.apiUrl('api/v1/client/ajax/email_template_add_edit_init_data');

            try {
                const res = await jq.get(url, { template_id });
                if (res.data && res.data.template) {
                this.template = {
                    temp_name: res.data.template.temp_name || '',
                    subject: res.data.template.subject || ''
                };
                // this.details = (res.data.template.details || []).map((x, i) => ({
                //     _k: `${i}-${Date.now()}`,
                //     content_type: x.content_type || 'body',
                //     content: x.content || ''
                // }));
                this.details = (res.data.template.details || [])
                  .map((x, i) => ({
                    _k: `${i}-${Date.now()}`,
                    content_type: x.content_type || 'body',
                    content: x.content || ''
                  }))
                  .sort((a, b) => {
                    const order = { header: 1, body: 2, footer: 3 };
                    return (order[a.content_type] || 99) - (order[b.content_type] || 99);
                  });

                }
            } catch (e) {
                this.alert(this.err_msg(e), 'error');
            }
        }
    },
    created() {
        this.setup_urls();
        this.set_template_id();
    },
    mounted: function(){
        this.fetchData();
    }
}
</script>

<style scoped>
/* Make the read-only content look like Quill */
::v-deep .ql-editor {
  padding: 10px;
  min-height: 120px;
  background: #f8f8f8;
}
</style>
