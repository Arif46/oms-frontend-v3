<template>
  <section class="wait-me">
    <div class="row mb-1">
      <div class="form-group task-input w-100">
        <div class="row">
          <div class="col-12">

            <!-- TABS -->
            <b-tabs pills card content-class="mt-2" nav-class="bg-light px-2 py-2 rounded">
              <!-- TAB 1: NOTES -->
              <b-tab title="Ladder Notes" active style="padding: 0 !important;">
                <div class="card" style="background:#EFEFEF;padding:10px">
                  <div class="col-md-12 card-body">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <h4 class="mb-0">Ladder Notes</h4>
                      <button style="height: 30px" @click="addLadderNotesModal()" class="btn btn-sm btn-primary">
                        Add New
                      </button>
                    </div>

                    <div class="card-content">
                      <div class="table-responsive text-nowrap wait-me" style="background: #fff; max-height:300px; overflow-y:auto">
                        <table class="table table-sm">
                          <thead>
                            <tr class="bg-color">
                              <th class="text-white text-center align-middle px-2" style="width:55px;">SL</th>
                              <th class="text-white text-left align-middle px-2" style="width:220px;">Thread</th>
                              <th class="text-white text-left align-middle px-2">Notes</th>
                              <th class="text-white text-center align-middle px-2" style="width:65px;">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-if="ladder_notes === null">
                              <td class="text-center text-warning" colspan="4">Loading data...</td>
                            </tr>
                            <tr v-else-if="ladder_notes && !ladder_notes.length">
                              <td class="text-center text-danger" colspan="4">Found no data</td>
                            </tr>
                            <tr v-else v-for="(item, index) in ladder_notes" :key="index">
                              <td class="text-center align-middle px-2">{{ index + 1 }}</td>
                              <td class="align-middle px-2">
                                <span>{{ item.thread_name || '—' }}</span>
                              </td>
                              <td class="align-middle px-2">{{ item.notes }}</td>
                              <td class="text-center align-middle px-2">
                                <i style="cursor:pointer;" @click="openModalNotesDetails(item)" class="fa fa-eye"></i>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>
                </div>
              </b-tab>

              <!-- TAB 2: DOCUMENTS -->
              <b-tab title="Ladder Documents" style="padding: 0 !important;">
                <div class="card" style="background:#EFEFEF;padding:10px">
                  <div class="col-md-12 card-body">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <h4 class="mb-0">Ladder Documents</h4>
                      <button style="height: 30px" @click="addLadderDocumentsModal()" class="btn btn-sm btn-primary">
                        Add New
                      </button>
                    </div>

                    <div class="card-content">
                      <div class="table-responsive text-nowrap wait-me" style="background:#fff; max-height:300px; overflow-y:auto">
                        <table class="table table-sm">
                          <thead>
                            <tr class="bg-color">
                              <th class="text-white px-2 text-center" style="width:55px;">SL</th>
                              <th class="text-white text-left align-middle px-2" style="width:220px;">Thread</th>
                              <th class="text-white text-left align-middle px-2">Name</th>
                              <th class="text-white text-center align-middle px-2" style="width:70px;">Open</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-if="ladder_documents === null">
                              <td class="text-center text-warning" colspan="4">Loading data...</td>
                            </tr>
                            <tr v-else-if="ladder_documents && !ladder_documents.length">
                              <td class="text-center text-danger" colspan="4">Found no data</td>
                            </tr>
                            <tr v-else v-for="(item, index) in ladder_documents" :key="index">
                              <td class="text-center align-middle px-2">{{ index + 1 }}</td>
                              <td class="align-middle px-2">{{ item.thread_name || '—' }}</td>
                              <td class="align-middle px-2">{{ item.name }}</td>
                              <td class="text-center align-middle px-2">
                                <a v-if="item.image_url" :href="item.image_url" download target="_blank" title="Open file">
                                  <i class="fa fa-file-image-o"></i>
                                </a>
                                <a v-else-if="item.url" :href="item.url" target="_blank" title="Open link">
                                  <i class="fa fa-link"></i>
                                </a>
                                <span v-else class="text-muted">—</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>
                </div>
              </b-tab>

              <!-- TAB 3: THREADS -->
              <b-tab title="Ladder Threads" style="padding: 0 !important;">
                <div class="card mb-2" style="background:#EFEFEF;padding:10px">
                  <div class="col-md-12 card-body">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <h4 class="mb-0">Ladder Threads</h4>
                      <button style="height: 30px" @click="openThreadModal()" class="btn btn-sm btn-primary">
                        Add Thread
                      </button>
                    </div>

                    <div class="card-content">
                      <div class="table-responsive text-nowrap wait-me" style="background:#fff; max-height:300px; overflow-y:auto">
                        <table class="table table-sm">
                          <thead>
                            <tr class="bg-color">
                              <th class="text-white text-center align-middle px-2" style="width:55px;">SL</th>
                              <th class="text-white text-left align-middle px-2">Thread</th>
                              <th class="text-white text-center align-middle px-2" style="width:110px;">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-if="ladder_threads === null">
                              <td class="text-center text-warning" colspan="3">Loading...</td>
                            </tr>
                            <tr v-else-if="ladder_threads && !ladder_threads.length">
                              <td class="text-center text-danger" colspan="3">Found no data</td>
                            </tr>
                            <tr v-else v-for="(t, i) in ladder_threads" :key="t.id">
                              <td class="text-center align-middle px-2">{{ i+1 }}</td>
                              <td class="align-middle px-2">
                                <span class="text-body fw-semibold">{{ t.name }}</span>
                              </td>
                              <td class="action-cell">
                                <b-button size="sm" variant="outline-primary" class="action-btn mr-1" @click="viewThread(t)">
                                  <i class="bx bx-show"></i>
                                </b-button>
                                <b-button size="sm" variant="outline-secondary" class="action-btn mr-1" @click="openThreadModal(t)">
                                  <i class="bx bx-edit"></i>
                                </b-button>
                                <!--
                                <b-button size="sm" variant="outline-danger" class="action-btn" @click="deleteThread(t)">
                                  <i class="bx bx-trash"></i>
                                </b-button>
                                -->
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>
                </div>

                <!-- Thread View -->
                <b-modal size="lg" ref="threadViewModal">
                  <template #modal-title>
                    <span class="text-secondary">
                      Thread: {{ (threadView.thread && threadView.thread.name) || '-' }}
                    </span>
                  </template>

                  <div class="row">
                    <!-- Notes -->
                    <div class="col-md-6">
                      <h6 class="mb-2">Notes</h6>
                      <div class="table-responsive" style="max-height:300px; overflow-y:auto;">
                        <table class="table table-sm mb-0">
                          <thead>
                            <tr class="bg-color">
                              <th class="text-white px-2" style="width:55px;">SL</th>
                              <th class="text-white">Note</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-if="threadView.notes === null"><td colspan="2" class="text-center text-muted">Loading…</td></tr>
                            <tr v-else-if="!threadView.notes.length"><td colspan="2" class="text-center text-danger">No notes</td></tr>
                            <tr v-else v-for="(n,i) in threadView.notes" :key="n.id || i">
                              <td class="align-middle px-2">{{ i+1 }}</td>
                              <td class="align-middle">
                                <div>{{ n.notes }}</div>
                                <div class="small text-muted" v-if="n.created_at">on {{ dDate(n.created_at) }}</div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <!-- Documents -->
                    <div class="col-md-6">
                      <h6 class="mb-2">Documents</h6>
                      <div class="table-responsive" style="max-height:300px; overflow-y:auto;">
                        <table class="table table-sm mb-0">
                          <thead>
                            <tr class="bg-color">
                              <th class="text-white px-2" style="width:55px;">SL</th>
                              <th class="text-white">Name</th>
                              <th class="text-white" style="width:70px;">Open</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-if="threadView.docs === null"><td colspan="3" class="text-center text-muted">Loading…</td></tr>
                            <tr v-else-if="!threadView.docs.length"><td colspan="3" class="text-center text-danger">No documents</td></tr>
                            <tr v-else v-for="(d,i) in threadView.docs" :key="d.id || i">
                              <td class="align-middle px-2">{{ i+1 }}</td>
                              <td class="align-middle">
                                <div>{{ d.name || '(untitled)' }}</div>
                                <div class="small text-muted" v-if="d.created_at">on {{ dDate(d.created_at) }}</div>
                              </td>
                              <td class="align-middle text-center">
                                <a v-if="d.image_url" :href="d.image_url" target="_blank" title="Open file"><i class="fa fa-file-image-o"></i></a>
                                <a v-else-if="d.url" :href="d.url" target="_blank" title="Open link"><i class="fa fa-link"></i></a>
                                <span v-else class="text-muted">—</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <template #modal-footer>
                    <div class="w-100 text-right">
                      <button class="btn btn-secondary btn-sm" @click="$refs.threadViewModal.hide()">Close</button>
                    </div>
                  </template>
                </b-modal>
              </b-tab>
            </b-tabs>

          </div>
        </div>
      </div>
    </div>

    <!-- NOTES MODAL -->
    <b-modal size="md" ref="ladderNotesModal">
      <template #modal-title>
        <span class="text-secondary">Ladder Notes</span>
      </template>

      <div class="row">
        <div class="form-group">
          <label>Thread <small class="text-muted">(optional)</small></label>
          <treeselect
            v-model="ladder.note_thread_id"
            :options="threadOptions"
            placeholder="Select thread (or leave empty)"
            :append-to-body="true"
            :open-direction="'bottom'"
            :z-index="3000"
            :clearable="true"
            :allow-clearing="true"
          />
        </div>
        <div class="form-group">
          <label for="task_notes">Notes <span class="text-danger">*</span></label>
          <textarea
            class="form-control input-padding"
            v-model="ladder.notes"
            placeholder="Ladder Notes"
            id="task_notes"
          ></textarea>
        </div>
      </div>

      <template #modal-footer>
        <div class="row mt-1 w-100">
          <div class="col text-right">
            <button type="button" class="btn btn-danger btn-sm mr-2" @click="$refs.ladderNotesModal.hide()">Cancel</button>
            <button type="button" class="btn btn-primary btn-sm" @click="addLadderNotes()">Save</button>
          </div>
        </div>
      </template>
    </b-modal>

    <!-- DOCUMENTS MODAL -->
    <b-modal size="md" ref="ladderDocumentModal">
      <template #modal-title>
        <span class="text-secondary">Ladder Documents</span>
      </template>

      <div class="row">
        <div class="form-group">
          <label>Thread <small class="text-muted">(optional)</small></label>
          <treeselect
            v-model="ladder.doc_thread_id"
            :options="threadOptions"
            placeholder="Select thread (or leave empty)"
            :append-to-body="true"
            :open-direction="'bottom'"
            :z-index="3000"
            :clearable="true"
            :allow-clearing="true"
          />
        </div>

        <div class="form-group">
          <label for="document_name">Document Name</label>
          <input class="form-control input-padding" v-model="ladder.document_name" placeholder="Name" id="document_name" style="height: 45px"/>
        </div>

        <div class="form-group">
          <label for="attachments">Attachments</label>
          <input type="file" class="form-control input-padding" style="height:45px" @change="getAttachments($event)" id="attachments" accept="image/*, .pdf"/>
        </div>

        <div class="form-group">
          <label for="url">Url</label>
          <input type="url" class="form-control input-padding" placeholder="Enter document url" v-model="ladder.url" style="height: 45px" id="url"/>
        </div>
      </div>

      <template #modal-footer>
        <div class="row mt-1 w-100">
          <div class="col text-right">
            <button type="button" class="btn btn-danger btn-sm mr-2" @click="$refs.ladderDocumentModal.hide()">Cancel</button>
            <button type="button" class="btn btn-primary btn-sm" @click="addLadderDocuments()">Save</button>
          </div>
        </div>
      </template>
    </b-modal>

    <!-- NOTE DETAILS -->
    <b-modal size="md" ref="ladderNotesDetailsModal">
      <template #modal-title>
        <span class="text-secondary">Ladder Notes Details</span>
      </template>
      <div class="row">
        <p class="mb-0"><strong>Thread:</strong> {{ notes_detais.thread_name || '—' }}</p>
        <p class="mt-2 mb-0">{{ notes_detais.notes }}</p>
      </div>
      <template #modal-footer>
        <div class="row mt-1 w-100">
          <div class="col text-right">
            <button type="button" class="btn btn-danger btn-sm" @click="$refs.ladderNotesDetailsModal.hide()">Close</button>
          </div>
        </div>
      </template>
    </b-modal>

    <!-- THREAD CREATE/EDIT -->
    <b-modal size="sm" ref="ladderThreadModal">
      <template #modal-title>
        <span class="text-secondary">Thread: {{ threadTitle }}</span>
      </template>

      <div class="row">
        <div class="form-group">
          <label>Thread Name <span class="text-danger">*</span></label>
          <input class="form-control" v-model="threadForm.name" placeholder="e.g., Client Feedback, Internal, QA"/>
        </div>
      </div>

      <template #modal-footer>
        <div class="w-100 text-right">
          <button class="btn btn-secondary btn-sm mr-2" @click="$refs.ladderThreadModal.hide()">Cancel</button>
          <button class="btn btn-primary btn-sm" @click="saveThread()">{{ threadForm.id ? 'Update' : 'Save' }}</button>
        </div>
      </template>
    </b-modal>
  </section>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import MainLayout from "../Partials/MainLayout.vue";
import CalendarComponent from "../Task/Calendar.vue";
import TagComponent from "../Task/Tag.vue";
import AssignUsers from "../Task/AssignUsers.vue";
import PriorityComponent from "../Task/Priority.vue";
import draggable from "vuedraggable";
import Swal from 'sweetalert2';

export default {
  name: "TaskLadder",
  components: { MainLayout, Treeselect, CalendarComponent, TagComponent, AssignUsers, PriorityComponent, draggable },
  data() {
    return {
      notes_detais: '',
      ladder_notes: [],
      ladder_documents: [],
      ladder_threads: null, // null=loading, []=empty, array
      attachments: [],
      ladder: {
        notes: "",
        document_name: "",
        id: "",
        url: "",
        note_thread_id: null, // nullable
        doc_thread_id: null,  // nullable
      },
      threadForm: { id: null, name: '' },
      threadView: { thread: null, notes: [], docs: [] }
    };
  },
  computed: {
    threadTitle() {
      return (this.threadView && this.threadView.thread)
        ? this.threadView.thread.name
        : '-';
    },
    threadOptions() {
      const base = [{ id: null, label: '— No thread —' }];
      if (!Array.isArray(this.ladder_threads)) return base;
      return base.concat(this.ladder_threads.map(function(t){ return { id: t.id, label: t.name }; }));
    }
  },
  methods: {
    dDate(d) {
      try { return new Date(d).toLocaleString(); } catch (e) { return d; }
    },

    /* VIEW */
    viewThread(t) {
      var tid = Number(t.id);
      this.threadView.thread = t;
      this.threadView.notes = Array.isArray(this.ladder_notes)
        ? this.ladder_notes.filter(function(n){ return Number(n.thread_id) === tid; })
        : [];
      this.threadView.docs = Array.isArray(this.ladder_documents)
        ? this.ladder_documents.filter(function(d){ return Number(d.thread_id) === tid; })
        : [];
      this.$refs.threadViewModal.show();
    },

    /* THREAD CRUD */
    openThreadModal(t) {
      this.threadForm.id = t ? t.id : null;
      this.threadForm.name = t ? t.name : '';
      this.$refs.ladderThreadModal.show();
    },
    async saveThread() {
      var ref = this;
      var jq = (ref.jq && typeof ref.jq === 'function') ? ref.jq() : (window.$ || window.jQuery);
      if (!ref.threadForm.name || !ref.threadForm.name.trim()) {
        if (ref.alert) ref.alert('Please enter a thread name', 'error'); else alert('Please enter a thread name');
        return;
      }
      try {
        if (ref.wait_me) ref.wait_me('.wait-me');
        const res = await jq.post(ref.apiUrl('api/v1/client/ajax/ladder-threads-store'), {
          ladder_id: ref.ladder.id,
          id: ref.threadForm.id,
          name: ref.threadForm.name.trim()
        });
        if (ref.alert) ref.alert(res.msg || 'Saved'); else console.log('Saved');
        ref.$refs.ladderThreadModal.hide();
        await ref.getInitLadderThreadsData(ref.ladder.id);
      } catch (e) {
        if (ref.alert) ref.alert(ref.err_msg ? ref.err_msg(e) : 'Error', 'error'); else console.error(e);
      } finally {
        if (ref.wait_me) ref.wait_me('.wait-me', 'hide');
      }
    },
    async deleteThread(t) {
      var ref = this;
      var jq = (ref.jq && typeof ref.jq === 'function') ? ref.jq() : (window.$ || window.jQuery);
      const confirm = await Swal.fire({
        title: 'Delete this thread?', text: 'Thread: ' + t.name, icon: 'warning',
        showCancelButton: true, confirmButtonText: 'Yes, delete', cancelButtonText: 'Cancel',
        buttonsStyling: false, customClass: { confirmButton: 'btn btn-danger ml-2', cancelButton: 'btn btn-secondary' }
      });
      if (!confirm.isConfirmed) return;
      try {
        if (ref.wait_me) ref.wait_me('.wait-me');
        const res = await jq.post(ref.apiUrl('api/v1/client/ajax/ladder-threads-delete'), { id: t.id });
        if (ref.alert) ref.alert(res.msg || 'Deleted'); else console.log('Deleted');
        await ref.getInitLadderThreadsData(ref.ladder.id);
      } catch (e) {
        if (ref.alert) ref.alert(ref.err_msg ? ref.err_msg(e) : 'Error', 'error'); else console.error(e);
      } finally {
        if (ref.wait_me) ref.wait_me('.wait-me', 'hide');
      }
    },

    /* EXISTING */
    openModalNotesDetails(item){
      this.notes_detais = item;
      this.$refs.ladderNotesDetailsModal.show();
    },
    addLadderDocumentsModal() {
      this.ladder.doc_thread_id = null;
      this.$refs.ladderDocumentModal.show();
    },
    addLadderNotesModal() {
      this.ladder.note_thread_id = null;
      this.$refs.ladderNotesModal.show();
    },
    getAttachments(e) {
      var files = e.target.files || [];
      this.attachments = [];
      for (var i = 0; i < files.length; i++) {
        this.attachments.push({ name: files[i].name, file: files[i] });
      }
    },

    async addLadderNotes() {
      var ref = this;
      var jq = (ref.jq && typeof ref.jq === 'function') ? ref.jq() : (window.$ || window.jQuery);
      if (!ref.ladder.notes || !ref.ladder.notes.trim()) {
        if (ref.alert) ref.alert('Please enter notes', 'error'); else alert('Please enter notes');
        return;
      }
      var params = {
        id: ref.ladder.id,
        notes: ref.ladder.notes,
        thread_id: (ref.ladder.note_thread_id !== null && ref.ladder.note_thread_id !== undefined) ? ref.ladder.note_thread_id : ''
      };
      if (ref.wait_me) ref.wait_me(".wait-me");
      try {
        const res = await jq.post(ref.apiUrl("api/v1/client/ajax/add_ladder_notes"), params);
        if (ref.alert) ref.alert(res.msg); else console.log(res.msg);
        ref.ladder.notes = '';
        ref.$refs.ladderNotesModal.hide();
        ref.getInitLadderNotesData(ref.ladder.id);
      } catch (error) {
        if (ref.alert) ref.alert(ref.err_msg ? ref.err_msg(error) : 'Error', "error"); else console.error(error);
      } finally {
        if (ref.wait_me) ref.wait_me(".wait-me", "hide");
      }
    },

    async addLadderDocuments() {
      var ref = this;
      var jq = (ref.jq && typeof ref.jq === 'function') ? ref.jq() : (window.$ || window.jQuery);
      try {
        if (ref.wait_me) ref.wait_me(".wait_me_list_data");
        var payload = new FormData();
        var firstFile = (this.attachments[0] && this.attachments[0].file) ? this.attachments[0].file : "";
        payload.append("file", firstFile);
        payload.append("document_name", this.ladder.document_name || '');
        payload.append("url", this.ladder.url || '');
        payload.append("id", this.ladder.id);
        payload.append("thread_id", (this.ladder.doc_thread_id !== null && this.ladder.doc_thread_id !== undefined) ? this.ladder.doc_thread_id : '');

        await jq.ajax({
          url: this.base_url + "/api/v1/client/ajax/add_ladder_documents",
          data: payload,
          cache: false,
          contentType: false,
          processData: false,
          type: "POST",
          success: (res) => {
            if (this.alert) this.alert(res.msg); else console.log(res.msg);
            this.ladder.document_name = '';
            this.ladder.url = '';
            this.attachments = [];
            this.getInitLadderDocumentsData(this.ladder.id);
            this.$refs.ladderDocumentModal.hide();
          },
        });
      } catch (error) {
        if (this.alert) this.alert(this.err_msg ? this.err_msg(error) : 'Error', "error"); else console.error(error);
      } finally {
        if (this.wait_me) this.wait_me(".wait_me_list_data", "hide");
      }
    },

    async getInitLadderNotesData(id) {
      var ref = this;
      var jq = (ref.jq && typeof ref.jq === 'function') ? ref.jq() : (window.$ || window.jQuery);
      try {
        const res = await jq.get(ref.apiUrl("api/v1/client/ajax/ladder-notes-init-data"), { id: id });
        this.ladder_notes = res.data && res.data.data ? res.data.data : [];
      } catch (e) {}
    },
    async getInitLadderDocumentsData(id) {
      var ref = this;
      var jq = (ref.jq && typeof ref.jq === 'function') ? ref.jq() : (window.$ || window.jQuery);
      try {
        const res = await jq.get(ref.apiUrl("api/v1/client/ajax/ladder-documnts-init-data"), { id: id });
        this.ladder_documents = res.data && res.data.data ? res.data.data : [];
      } catch (e) {}
    },
    async getInitLadderThreadsData(id) {
      var ref = this;
      var jq = (ref.jq && typeof ref.jq === 'function') ? ref.jq() : (window.$ || window.jQuery);
      this.ladder_threads = null;
      try {
        const res = await jq.get(ref.apiUrl('api/v1/client/ajax/ladder-threads-init-data'), { id: id });
        this.ladder_threads = (res.data && res.data.data) ? res.data.data : [];
      } catch (e) {
        this.ladder_threads = [];
      }
    },
  },
  created() {
    if (this.setup_urls) this.setup_urls();
  },
  mounted() {
    // keep your hash_id usage but without optional chaining
    var decoded = this.hash_id ? this.hash_id(this.$route.params.id, false) : null;
    this.ladder.id = (decoded && decoded[0]) ? decoded[0] : (this.$route.params.id || '');
    if (this.ladder.id) {
      this.getInitLadderThreadsData(this.ladder.id);
      this.getInitLadderNotesData(this.ladder.id);
      this.getInitLadderDocumentsData(this.ladder.id);
    }
  },
};
</script>


<style scoped>
/* actions tidy, no wrapping */
.action-cell {
  white-space: nowrap;
  text-align: center;
  vertical-align: middle;
  padding: 4px 8px;
}

/* uniform square icon buttons */
.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  line-height: 1;
}
.action-btn i { font-size: 16px; }
.action-btn:hover { opacity: .9; }

.bg-color { background: #13426C !important; }

.modal-body { min-height: 200px !important; padding: 0.8rem !important; }
.modal .btn-close { background-color: none !important; padding: 0 0 0px 0px !important; margin: 0px 38px 0 auto !important; z-index: 1; }
.modal-simple .modal-content { padding: 0.5rem !important; }
.modal-simple .btn-close { position: absolute; top: -6px !important; }

.bg-body { background: #fff !important; }

.title-style { margin-top: -1%; margin-bottom: 0.5%; }
.fa-star { font-size: 12px; margin-right: 5px; }

.task-font-size { font-size: 14px; }

.icon-style {
  cursor: pointer;
  border-radius: 60px;
  border: 0.6px dashed #aeacb0;
  padding: 0.5em 0.5em;
  background: white;
  color: #ddd;
  font-size: 12px;
  margin-right: 10px;
}
.cancle-icon { font-size: 18px; cursor: pointer; }

.task-input { position: relative; }
.btn-icon { position: absolute; right: 14px; top: 3%; display: inline-flex; background-color: #fff; width: 18%; height: 35px; }
.button-save { cursor: pointer; display: inline-block; margin-right: 6%; }

.calendar-div {
  width: 40%;
  height: 277px;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  right: 1%;
  z-index: 1111;
  float: right;
  box-shadow: 0 1px 10px #00000040;
}

.tag-div {
  width: 29%;
  min-height: 45%;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  right: 1%;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}
.user-div {
  width: 25%;
  min-height: 150px;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  right: 13px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}
.priority-div {
  width: 10%;
  min-height: 58%;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  right: 8%;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}

.fa-thumbtack { font-size: 12px; }

.task-item { display: flow-root; padding: 3%; cursor: pointer; }
.ladder-width { width: 46% !important; margin-left: 29%; }
.input-padding { padding: 1.1rem !important; }

.row-fluid { white-space: nowrap; }
.row-fluid .col-md-3 { display: inline-block; }
.scrolling-wrapper { overflow-x: auto; }
</style>
