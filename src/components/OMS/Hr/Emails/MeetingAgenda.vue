<template>
  <section>
    <main-layout>
      <div class="mb-4">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <router-link to="/hr" class="text-decoration-none">HR</router-link>
            </li>
            <li class="breadcrumb-item">
              <router-link to="/meeting/meetings" class="text-decoration-none">Meetings</router-link>
            </li>
            <li class="breadcrumb-item active" aria-current="page">Agenda</li>
          </ol>
        </nav>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h5 class="card-title mb-0">Meeting Agenda - {{ meeting.title }}</h5>
              <p class="card-subtitle text-muted mb-0 pt-3">
                {{ formatDate(meeting.meeting_date) }} | {{ meeting.start_time }} - {{ meeting.end_time }}
              </p>
            </div>
            <button class="btn btn-primary btn-sm" @click="addAgendaItem">
              <i class="fa fa-plus me-1"></i> Add Item
            </button>
          </div>
        </div>
        
        <div class="card-body">
          <!-- Drag and drop agenda items -->
          <draggable v-model="agendaItems" @end="updateOrder" handle=".drag-handle">
            <div v-for="(item, index) in agendaItems" :key="item.id" class="card mb-2">
              <div class="card-body">
                <div class="d-flex align-items-start">
                  <!-- Drag handle -->
                  <div class="drag-handle me-3" style="cursor: move;">
                    <i class="fa fa-bars text-muted"></i>
                  </div>
                  
                  <!-- Item number -->
                  <div class="me-3 text-center" style="min-width: 40px;">
                    <span class="badge bg-primary rounded-circle p-2">{{ index + 1 }}</span>
                  </div>
                  
                  <!-- Agenda content -->
                  <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                      <h6 class="mb-0">{{ item.title }}</h6>
                      <div>
                        <button class="btn btn-sm btn-icon" @click="editAgendaItem(item)">
                          <i class="fa fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-icon text-danger" @click="deleteAgendaItem(item)">
                          <i class="fa fa-trash"></i>
                        </button>
                      </div>
                    </div>
                    
                    <p class="text-muted mb-2">{{ item.description }}</p>
                    
                    <!-- Additional details -->
                    <div class="row">
                       
                      <div class="col-md-4">
                        <small class="text-muted">
                          Status: 
                          <span :class="`badge badge-${getAgendaStatusClass(item.status)}`">
                            {{ item.status }}
                          </span>
                        </small>
                      </div>
                    </div> 
                  </div>
                </div>
              </div>
            </div>
          </draggable>
          
          <!-- Empty state -->
          <div v-if="agendaItems.length === 0" class="text-center py-5">
            <i class="fa fa-clipboard-list fa-3x text-muted mb-3"></i>
            <h5>No agenda items yet</h5>
            <p class="text-muted">Add agenda items to structure your meeting</p>
            <button class="btn btn-primary" @click="addAgendaItem">
              <i class="fa fa-plus me-1"></i> Add First Item
            </button>
          </div> 
        </div>
      </div>
      
      <!-- Agenda Item Modal -->
      <b-modal ref="agendaModal" :title="modalTitle" hide-footer>
        <form @submit.prevent="saveAgendaItem">
          <div class="mb-3">
            <label class="form-label">Title <span class="text-danger">*</span></label>
            <input type="text" class="form-control" v-model="currentItem.title" required>
          </div>
          
          <div class="mb-3">
            <label class="form-label">Description</label>
            <textarea class="form-control" v-model="currentItem.description" rows="3"></textarea>
          </div>
          
          <div class="mb-3">
            <label class="form-label">Status</label>
            <select class="form-select" v-model="currentItem.status">
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="deferred">Deferred</option>
            </select>
          </div>
        
          
          <div class="d-flex justify-content-end gap-2">
            <button type="button" class="btn btn-outline-secondary" @click="closeModal">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Item</button>
          </div>
        </form>
      </b-modal>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import draggable from 'vuedraggable';

export default {
  name: 'MeetingAgenda',
  components: {
    MainLayout,
    draggable
  },
  data() {
    return {
      meeting: {},
      agendaItems: [],
      participants: [],
      currentItem: {
        id: null,
        title: '',
        description: '',
        duration_minutes: 15,
        presenter_id: null,
        status: 'pending'
      },
      isEditMode: false,
      isSaving: false
    };
  },
  computed: {
    modalTitle() {
      return this.isEditMode ? 'Edit Agenda Item' : 'Add Agenda Item';
    }
  },
  methods: {
    getAgendaStatusClass(status) {
      const classes = {
        'pending': 'warning',
        'in_progress': 'info',
        'completed': 'success',
        'deferred': 'secondary'
      };
      return classes[status] || 'secondary';
    },
    
    async loadMeetingData() {
      const meetingId = this.hash_id(this.$route.params.id, false)[0];
      try {
        const res = await this.jq().get(this.apiUrl("api/v1/client/meeting/get_meeting_by_id"), {
          id: meetingId
        });
        this.meeting = res.data.meeting;
        this.loadAgenda();
        this.loadParticipants();
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      }
    },
    
    async loadAgenda() {
      try {
        const res = await this.jq().get(this.apiUrl("api/v1/client/meeting/agenda"), {
          meeting_id: this.hash_id(this.$route.params.id, false)[0]
        });
        this.agendaItems = res.data.agenda_items || [];
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      }
    },
    
    async loadParticipants() {
      try {
        const res = await this.jq().get(this.apiUrl("api/v1/client/meeting/participants"), {
          meeting_id: this.hash_id(this.$route.params.id, false)[0]
        });
        this.participants = res.data.participants || [];
      } catch (error) {
        console.error('Failed to load participants:', error);
      }
    },
    
    addAgendaItem() {
      this.isEditMode = false;
      this.currentItem = {
        id: null,
        title: '',
        description: '',
        duration_minutes: 15,
        presenter_id: null,
        status: 'pending'
      };
      this.$refs.agendaModal.show();
    },
    
    editAgendaItem(item) {
      this.isEditMode = true;
      this.currentItem = { ...item };
      this.$refs.agendaModal.show();
    },
    
    async saveAgendaItem() {
        try {
            // First, save agenda item without files
            const agendaData = {
            meeting_id: this.hash_id(this.$route.params.id, false)[0],
            title: this.currentItem.title,
            description: this.currentItem.description,
            presenter_id: this.currentItem.presenter_id,
            presenter_name: this.currentItem.presenter_name,
            estimated_duration_minutes: this.currentItem.estimated_duration_minutes,
            status: this.currentItem.status
            };
            
            const url = this.isEditMode 
            ? 'api/v1/client/meeting/update_agenda_item'
            : 'api/v1/client/meeting/add_agenda_item';
            
            // ✅ Use regular POST (not FormData) for agenda data
            const res = await this.jq().post(this.apiUrl(url), agendaData);
            
            
            this.alert(res.msg);
            this.closeModal();
            this.loadAgenda();
            
        } catch (error) {
            this.alert(this.err_msg(error), 'error');
        }
    },
    async updateOrder() {
      const orderData = this.agendaItems.map((item, index) => ({
        id: item.id,
        order: index + 1
      }));
      
      try {
        await this.jq().post(this.apiUrl("api/v1/client/meeting/update_agenda_order"), {
          items: orderData
        });
      } catch (error) {
        console.error('Failed to update order:', error);
      }
    },
    async deleteAgendaItem(item) {
      if (confirm('Are you sure you want to delete this agenda item?')) {
        try {
          await this.jq().post(this.apiUrl("api/v1/client/meeting/delete_agenda_item"), {
            id: item.id
          });
          this.loadAgenda();
        } catch (error) {
          this.alert(this.err_msg(error), 'error');
        }
      }
    },
    closeModal() {
      this.$refs.agendaModal.hide();
    },
    
    backToList() {
      this.$router.push('/meeting/meetings');
    },
    
    formatDate(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    }
  },
  created() {
    this.setup_urls();
    this.loadMeetingData();
  }
};
</script>

<style scoped>
.drag-handle {
  padding: 8px;
  border-radius: 4px;
}

.drag-handle:hover {
  background-color: #f8f9fa;
}

.card {
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
</style>