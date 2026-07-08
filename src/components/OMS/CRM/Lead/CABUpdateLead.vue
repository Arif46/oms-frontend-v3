<template>
  <b-modal ref="leadAddOrUpdateModal" size="lg" hide-footer>
    <template #modal-title>
      <span class="text-primary"> Update CAB Lead</span>
    </template>

    <section id="lead-form">
      <!-- =========== CAB Sync Section (Single / Range) =========== -->
      <div class="card mb-1">
        <div class="card-body">
          <div class="d-flex align-items-center mb-2">
            <h6 class="mb-0 mr-2">Sync from E-CAB</h6>
            <b-form-checkbox v-model="cab.autoSave" switch class="ml-auto" :value="true" :unchecked-value="false">
              Auto save on Databse
            </b-form-checkbox>
          </div>

          <div class="row">
            <div class="col-12 mb-1">
              <div class="btn-group btn-group-sm">
                <button
                  type="button"
                  class="btn"
                  :class="cab.mode === 'single' ? 'btn-primary' : 'btn-outline-primary'"
                  @click="cab.mode = 'single'"
                >Single</button>
                <button
                  type="button"
                  class="btn"
                  :class="cab.mode === 'range' ? 'btn-primary' : 'btn-outline-primary'"
                  @click="cab.mode = 'range'"
                >Range</button>
              </div>
            </div>

            <!-- Single -->
            <div class="col-md-6" v-if="cab.mode === 'single'">
              <div class="form-group">
                <label class="form-label">Company ID</label>
                <input type="number" class="form-control" v-model.trim="cab.singleId" placeholder="e.g., 1599" />
              </div>
            </div>

            <!-- Range -->
            <div class="col-md-3" v-if="cab.mode === 'range'">
              <div class="form-group">
                <label class="form-label">Start ID</label>
                <input type="number" class="form-control" v-model.trim="cab.startId" placeholder="e.g., 1601" />
              </div>
            </div>
            <div class="col-md-3" v-if="cab.mode === 'range'">
              <div class="form-group">
                <label class="form-label">End ID</label>
                <input type="number" class="form-control" v-model.trim="cab.endId" placeholder="e.g., 1602" />
              </div>
            </div>

            <div class="col-md-3 align-self-end" style="margin-bottom: 22px;">
              <button
                type="button"
                class="btn btn-label-secondary btn-sm"
                :disabled="cab.loading"
                @click="fetchFromCAB"
              >
                <i class="fa fa-download mr-1"></i>
                {{ cab.loading ? 'Fetching...' : 'Fetch from E-CAB' }}
              </button>
            </div>
            <div class="col-md-3 align-self-end" style="margin-bottom: 22px;">
                <button
                type="button"
                class="btn btn-label-secondary btn-sm"
                :disabled="cab.loading"
                @click="fetchFromCAB2"
              >
                <i class="fa fa-download mr-1"></i>
                {{ cab.loading ? 'Fetching...' : 'Fetch from FACD' }}
              </button>
            </div>
          </div>

          <!-- Error -->
          <div v-if="cab.error" class="alert alert-danger py-1 my-1">
            {{ cab.error }}
          </div>


          <!-- Range Results -->
          <div v-if="cab.results.length" class="table-responsive mt-2">
            <table class="table table-sm table-bordered">
              <thead>
                <tr>
                  <th style="width: 100px; color: white">Company ID</th>
                  <th  style="color: white">Company Name</th>
                  <th  style="color: white">Website</th>
                  <!-- <th style="width: 90px">Action</th> -->
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, idx) in cab.results" :key="idx">
                  <td>{{ row.id || row.company_id }}</td>
                  <td>{{ row.company_name || row.name }}</td>
                  <td>
                    <a v-if="row.website" :href="row.website" target="_blank" rel="noopener">{{ row.website }}</a>
                    <span v-else>—</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Single Result Mini Badge -->
          <!-- <div v-if="cab.mode === 'single' && cab.lastLoadedId" class="small text-success mt-1">
            Loaded company #{{ cab.lastLoadedId }} into form.
          </div> -->
        </div>
      </div>
      <!-- =========== /CAB Sync Section =========== -->

      <!-- ===== Your existing lead fields ===== -->
       
      <div class="row mt-1">
        <div class="col text-right">
          <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                  @click="$refs.leadAddOrUpdateModal.hide()">Cancel</button>

          <!-- <button type="button" class="btn btn-label-secondary btn-sm waves-effect waves-float waves-light"
                  v-if="lead.id" @click="updatedData()">Update</button>

          <button type="button" class="btn btn-label-secondary btn-sm waves-effect waves-float waves-light"
                  v-else @click="storeData()">Save</button> -->
        </div>
      </div>
    </section>
  </b-modal>
</template>

<script>
import Treeselect from '@riophae/vue-treeselect'
import Swal from 'sweetalert2'

export default {
  name: 'CABUpdateLead',
  components: { Treeselect },
  metaInfo: { titleTemplate: '%s | Add Or Update Lead' },
  data() {
    return {
      // NEW: CAB fetch state
      cab: {
        mode: 'single',       // 'single' | 'range'
        singleId: '',
        startId: '',
        endId: '',
        autoSave: true,       // appends ?save=true
        loading: false,
        results: [],          // holds range results
        lastLoadedId: null,   // for single success badge
        error: ''
      },

      lead: {
        id: '',
        lead_type: 'company',
        company_name: '',
        first_name: '',
        last_name: '',
        company_type_id: null,
        website: '',
        priority_status_id: null,
        client_status_id: null,
        source: null,
        address_book: {
          contact_person_name: '',
          contact_person_email: '',
          department: '',
          designation: '',
          phone: '',
          phone2: '',
          contact_person_social_links: {
            facebook: '',
            linkedin: '',
            twitter: '',
            pinterest: '',
            youtube: '',
          },
        }
      }
    }
  },
  computed: {
    companyTypes() { return this.dropdownList.companyTypes },
    priorityStatusList() {
      const rows = this.getStatuseByGroupCode('priority_statuses') || []
      return rows.map(item => ({ id: item.id, label: item.name }))
    },
    clientStatusList() {
      const rows = this.getStatuseByGroupCode('client_statuses') || []
      return rows.map(item => ({ id: item.id, label: item.name }))
    }
  },
  methods: {
    // ===== NEW: CAB fetcher =====
    async fetchFromCAB() {
      this.cab.error = ''
      this.cab.results = []
      this.cab.lastLoadedId = null

      const ref = this
      const jq = ref.jq()

      try {
        ref.cab.loading = true
        ref.wait_me('#lead-form')

        const saveQ = this.cab.autoSave ? 'true' : 'false'

        if (this.cab.mode === 'single') {
          if (!this.cab.singleId) {
            this.cab.error = 'Please enter a Company ID.'
            return
          }
          const url = `https://cap-scrapper.studypress.org/api/company/${this.cab.singleId}?save=${saveQ}`
          const res = await jq.get(url)

          // Some backends wrap data, handle both plain and wrapped
          const data = res.data
          this.cab.results = [res.data]
          Swal.fire({
            icon: 'success',
            title: `Data Fetched Successfuly`,
            showConfirmButton: false,
            timer: 1200
          })

            if (saveQ == 'true') {
                this.storeData()
            }

        } else {
          // range
        if (!this.cab.startId || !this.cab.endId) {
            this.cab.error = 'Please enter both Start ID and End ID.'
            ref.wait_me('#lead-form', 'hide')
            return
        }

        const start = parseInt(this.cab.startId, 10)
        const end   = parseInt(this.cab.endId, 10)

        if (isNaN(start) || isNaN(end) || start > end) {
            this.cab.error = 'Invalid range. Ensure Start ID ≤ End ID.'
            ref.wait_me('#lead-form', 'hide')
            return
        }

        // NEW: limit range to max 10 IDs
        const count = (end - start) + 1
        if (count > 10) {
            this.cab.error = `Range too large. Max 10 IDs per request (you requested ${count}).`
            ref.wait_me('#lead-form', 'hide')
            return
        }

          const url = `https://cap-scrapper.studypress.org/api/companies/${start}-${end}?save=${saveQ}`
          const res = await jq.get(url)
          const list = res.results

          if (Array.isArray(list) && list.length) {
            this.cab.results = list.map(function (row) {
                return row.data
            })

            Swal.fire({
              icon: 'success',
              title: `Fetched ${list.length} companies`,
              text: 'Click “Load” on a row to fill the form.',
              timer: 1500,
              showConfirmButton: false
            })
            
            if (saveQ == 'true') {
                this.storeData()
            }
        } else {
            this.cab.error = 'No companies returned for this range.'
            ref.wait_me('#lead-form', 'hide')
          }
        }

      } catch (err) {
        this.cab.error = this.err_msg ? this.err_msg(err) : (err.message || 'Fetch failed')
        ref.wait_me('#lead-form', 'hide')
      } finally {
        this.cab.loading = false
      }
    },
    async fetchFromCAB2() {

       if (!this.cab.startId || !this.cab.endId) {
            this.cab.error = 'Please enter both Start ID and End ID.'
            ref.wait_me('#lead-form', 'hide')
            return
        }

        const start = parseInt(this.cab.startId, 10)
        const end   = parseInt(this.cab.endId, 10)

        if (isNaN(start) || isNaN(end) || start > end) {
            this.cab.error = 'Invalid range. Ensure Start ID ≤ End ID.'
            ref.wait_me('#lead-form', 'hide')
            return
        }

      this.cab.error = ''
      this.cab.results = []
      this.cab.lastLoadedId = null

      const ref = this
      const jq = ref.jq()

      try {
        ref.cab.loading = true
        ref.wait_me('#lead-form')
       
        const url = `https://cap-scrapper.studypress.org/api/db/companies`
        const res = await jq.get(url)

        // Some backends wrap data, handle both plain and wrapped
        this.cab.results = [res.data]
        Swal.fire({
          icon: 'success',
          title: `Data Fetched Successfuly`,
          showConfirmButton: false,
          timer: 1200
        })
        
        this.storeData2()

      } catch (err) {
        this.cab.error = this.err_msg ? this.err_msg(err) : (err.message || 'Fetch failed')
        ref.wait_me('#lead-form', 'hide')
      } finally {
        this.cab.loading = false
      }
    },

    // ===== Your existing methods (kept) =====
    resetData() {
      this.cab = { mode: 'single', singleId: '', startId: '', endId: '', autoSave: true, loading: false, results: [], lastLoadedId: null, error: '' }
    },

    CABLeadAddOrUpdateModal() {
      this.resetData()
      this.$refs.leadAddOrUpdateModal.show()
    },

    hideAddOrUpdateModal() {
      this.resetData()
      this.$refs.leadAddOrUpdateModal.hide()
    },

    async storeData() {
      const ref = this
      const jq = ref.jq()
      try {
        const res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_cab_lead_data'), this.cab)
        this.$refs.leadAddOrUpdateModal.hide()
        Swal.fire({ icon: 'success', title: res.msg, showConfirmButton: false, timer: 1800 })

        if (res.success === true) {
            this.getListData()
        }

        // this.hideAddOrUpdateModal()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error")
      } finally {
        ref.wait_me('#lead-form', 'hide')
      }
    },
    async storeData2() {
      const ref = this
      const jq = ref.jq()
      try {
        console.log(this.cab.results);

        const start = Number(this.cab.startId);
        const end   = Number(this.cab.endId);

        // copy results[0] and filter rows by cab_company_id in range
        let filtered = [];
        if (Array.isArray(this.cab.results[0])) {
          filtered = this.cab.results[0].filter(r => {
            const id = Number(r && r.id);
            return Number.isFinite(id) && id >= start && id <= end;
          });
        }

        // overwrite results[0] with filtered rows before posting
        const payload = {
          ...this.cab,
          results: [filtered]
        };
        const res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_cab_lead_data2'), payload)
        this.$refs.leadAddOrUpdateModal.hide()
        Swal.fire({ icon: 'success', title: res.msg, showConfirmButton: false, timer: 1800 })

        if (res.success === true) {
            this.getListData()
        }

        // this.hideAddOrUpdateModal()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error")
      } finally {
        ref.wait_me('#lead-form', 'hide')
      }
    },

    getListData() { this.$emit('getListData') }
  },

  created() { this.setup_urls() },
  mounted() {}
}
</script>
