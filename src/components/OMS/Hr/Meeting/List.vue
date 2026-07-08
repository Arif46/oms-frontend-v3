<template>
  <section class="">
    <main-layout>
      <div class="breadcrumb-wrapper mb-2">
        <span class="text-secondary text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
        <span class="text-secondary text-bold-600">Meeting Minutes<i class='bx bxs-right-arrow-alt'></i></span>
        <span class="text-dark">Meeting List</span>
      </div>

      <div class="card box-shadow-unset" style="background:#EFEFEF;padding:10px">
        <div class="card-body p-0">
          <div class="form-row">
            <div class="col-md-9">
              <h5 class="card-header text-gradient text-bold-800" style="margin-left: -8px;">Meeting Minutes</h5>
            </div>
            <div class="col-md-3 text-right">
              <router-link to="/meeting/meetings/add-or-update-meeting" style="margin-right: 13px;" class="btn btn-label-secondary btn-sm btn-sm-custom mt-3">
                <i class="fa fa-plus"></i> Add New Meeting
              </router-link>
            </div>
          </div>
        </div>

        <!-- Filter Buttons -->
        <div class="col-sm-12 mt-3 px-3">
          <div class="btn-group" role="group">
            <button 
              type="button" 
              class="btn btn-sm" 
              :class="currentFilter === 'today' ? 'btn-primary' : 'btn-outline-primary'"
              @click="setFilter('today')"
            >
              <i class="fa fa-calendar-day mr-1"></i> Today
            </button>
            <button 
              type="button" 
              class="btn btn-sm" 
              :class="currentFilter === 'upcoming' ? 'btn-primary' : 'btn-outline-primary'"
              @click="setFilter('upcoming')"
            >
              <i class="fa fa-calendar-plus mr-1"></i> Upcoming
            </button>
            <button 
              type="button" 
              class="btn btn-sm" 
              :class="currentFilter === 'archive' ? 'btn-primary' : 'btn-outline-primary'"
              @click="setFilter('archive')"
            >
              <i class="fa fa-archive mr-1"></i> Archive
            </button>
            <button 
              type="button" 
              class="btn btn-sm" 
              :class="currentFilter === 'all' ? 'btn-primary' : 'btn-outline-primary'"
              @click="setFilter('all')"
            >
              <i class="fa fa-list mr-1"></i> All
            </button>
          </div>
        </div>

        <div class="col-sm-12 wait_me_list_data mt-3">
          <table class="table table-striped table-sm table-hover wait-me">
            <thead>
              <tr>
                <th style="width:60px">SL.</th>
                <th>Meeting Title</th>
                <th>Meeting Details</th>
                <th>Host</th>
                <th>Status</th>
                <th style="width:150px;">Actions</th>
              </tr>
            </thead>
            <tbody class="table-border-bottom-0 d-font-size" v-if="listData && listData.length > 0">
              <tr v-for="(item, index) in listData" :key="index">
                <td>{{ index + pagination.slOffset }}</td>
                <td>
                  <div class="d-flex flex-column gap-1">
                    <!-- Meeting title -->
                    <span class="text-body text-truncate fw-semibold">{{ item.title }}</span>

                    <!-- Badges -->
                    <div class="d-flex flex-wrap gap-1 align-items-center">
                      <span 
                        class="badge badge-meeting-type"
                        style="background-color: darkgreen; color: white;"
                        v-text="formatMeetingType(item.meeting_type_id)">
                      </span>
                      
                      <span 
                        class="badge badge-meeting-date"
                        style="background-color: orangered; color: white;"
                        v-if="item.meeting_date"
                        v-text="formatDate(item.meeting_date)">
                      </span>
                    </div>
                  </div>
                </td>

                <td>
                  <div class="d-flex flex-column">
                    <small class="text-truncate">
                      <i class="fa fa-clock mr-1"></i>
                      {{ item.start_time }} - {{ item.end_time }}
                      <span v-if="item.duration_minutes">({{ item.duration_minutes }} min)</span>
                    </small>
                    <small class="text-truncate text-muted" v-if="item.description">
                      {{ truncateText(item.description, 50) }}
                    </small>
                  </div>
                </td>
              
               <td>
                  <div class="simple-badges">
                    <!-- Host -->
                    <span class="badge host" title="Host">
                      {{ item.host_name }}
                    </span>
                    
                    <!-- Total Participants count -->
                    <span class="badge participants" v-if="item.participants_count" title="Total Participants">
                      {{ item.participants_count }}
                    </span>
                    
                    <!-- Present Count -->
                    <span class="badge present" v-if="item.present_count > 0" title="Present">
                      <i class="fa fa-check-circle"></i> {{ item.present_count }}
                    </span>
                    
                    <!-- Late Count -->
                    <span class="badge late" v-if="item.late_count > 0" title="Late">
                      <i class="fa fa-clock"></i> {{ item.late_count }}
                    </span>
                    
                    <!-- Absent Count -->
                    <span class="badge absent" v-if="item.absent_count > 0" title="Absent">
                      <i class="fa fa-times-circle"></i> {{ item.absent_count }}
                    </span>
                    
                    <!-- Online meeting link -->
                    <a v-if="item.online_meeting_link" 
                      :href="item.online_meeting_link" 
                      target="_blank" 
                      class="badge join-online" 
                      title="Join Online Meeting">
                      Join Online
                    </a>
                  </div>
                </td>

                <td>
                  <div class="status-container">
                    <!-- Status Badge (clickable) -->
                    <span 
                      :class="getStatusBadgeClass(item.status)"
                      @click="openStatusModal(item)"
                      style="cursor: pointer;"
                      v-tooltip="'Click to change status'"
                    >
                      {{ formatStatus(item.status) }}
                      <i class="fa fa-chevron-down ml-1" style="font-size: 10px;"></i>
                    </span>
                  </div>
                </td>

              <td class="align-middle">
                <div class="d-flex gap-1" style="flex-wrap: nowrap;">
                  <!-- View Details -->
                  <button class="btn btn-sm btn-icon-hover btn-hover-info" 
                          v-tooltip="'View Details'" 
                          @click="viewMeeting(item)">
                    <i class="fa fa-eye"></i>
                  </button>
                  
                  <!-- Edit Meeting -->
                  <button class="btn btn-sm btn-icon-hover btn-hover-warning" 
                          v-tooltip="'Edit Meeting'" 
                          @click="editMeeting(item)">
                    <i class="fa fa-edit"></i>
                  </button>

                  <!-- Delete Meeting -->
                  <button class="btn btn-sm btn-icon-hover btn-hover-dark" 
                          v-tooltip="'Delete Meeting'" 
                          @click="deleteMeeting(item)">
                    <i class="fa fa-trash"></i>
                  </button>
                  
                  <!-- Send Invitation -->
                  <button class="btn btn-sm btn-icon-hover btn-hover-danger" 
                          v-tooltip="'Send Invitation'" 
                          @click="sendInvitation(item)">
                    <i class="fa fa-envelope"></i>
                  </button>
                </div>
              </td>
              </tr>
            </tbody>
            <tbody v-else class="table-border-bottom-0">
              <tr>
                <th colspan="6" class="text-center">
                  <span v-if="listData === null">Loading meetings...</span>
                  <span v-else class="text-danger">
                    <i class="fa fa-exclamation-triangle"></i>
                    No {{ filterLabels[currentFilter].toLowerCase() }} found.
                  </span>
                </th>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="col-sm-12 mb-2 mt-2">
          <div class="dataTables_info" style="margin-top: 7px;position: absolute;">
            Showing {{ pagination.from }} to {{ pagination.to }} of {{ pagination.totalRows }} entries
          </div>
          <b-pagination style="float:right;" size="sm" v-model="pagination.currentPage" pills
            :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
          </b-pagination>
        </div>
      </div>

      <!-- Status Update Modal -->
      <b-modal 
        id="status-update-modal" 
        ref="statusUpdateModal"
        title="Update Meeting Status" 
        hide-footer
        size="md"
      >
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Current Status</label>
            <p>
              <span :class="getStatusBadgeClass(selectedMeeting ? selectedMeeting.status : '')">
                {{ formatStatus(selectedMeeting ? selectedMeeting.status : '') }}
              </span>
            </p>
          </div>
          
          <div class="form-group mt-3">
            <label class="form-label">New Status <span class="text-danger">*</span></label>
            <select class="form-control" v-model="statusUpdateData.status">
              <option value="">Select Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="in_progress">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          
          <div class="form-group mt-3" v-if="statusUpdateData.status === 'cancelled'">
            <label class="form-label">Cancellation Reason <span class="text-danger">*</span></label>
            <textarea 
              class="form-control" 
              rows="3" 
              v-model="statusUpdateData.cancellation_reason"
              placeholder="Please provide reason for cancellation"
            ></textarea>
          </div>
        </div>
        
        <div class="modal-footer px-0 pb-0">
          <button type="button" class="btn btn-secondary" @click="closeStatusModal">
            Cancel
          </button>
          <button 
            type="button" 
            class="btn btn-primary" 
            @click="updateMeetingStatus"
            :disabled="!isValidStatusUpdate || statusUpdating"
          >
            <i class="fa fa-spinner fa-spin" v-if="statusUpdating"></i>
            <span v-else>Update Status</span>
          </button>
        </div>
      </b-modal>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Swal from 'sweetalert2';

export default {
  name: 'MeetingList',
  metaInfo: {
    titleTemplate: '%s | Meeting Minutes'
  },
  components: {
    MainLayout,
  },
  data() {
    return {
      listData: null,
      selectedMeeting: null,
      filters: {
        meeting_type_id: '',
        status: '',
        from_date: '',
        to_date: '',
        filter_type: 'today'
      },
      currentFilter: 'today',
      filterLabels: {
        today: "Today's Meetings",
        upcoming: "Upcoming Meetings",
        archive: "Archive Meetings",
        all: "All Meetings"
      },
      pagination: {
        currentPage: 1,
        perPage: 20,
        totalRows: 0,
        from: 0,
        to: 0,
        slOffset: 0
      },
      // Status update related
      statusUpdateData: {
        meeting_id: null,
        status: '',
        cancellation_reason: ''
      },
      statusUpdating: false
    }
  },
  computed: {
    isValidStatusUpdate() {
      if (!this.statusUpdateData.status) return false;
      if (this.statusUpdateData.status === 'cancelled' && 
          (!this.statusUpdateData.cancellation_reason || !this.statusUpdateData.cancellation_reason.trim())) {
        return false;
      }
      return true;
    }
  },
  methods: {
    openStatusModal(meeting) {
      this.selectedMeeting = meeting;
      this.statusUpdateData = {
        meeting_id: meeting.id,
        status: '',
        cancellation_reason: ''
      };
      this.$refs.statusUpdateModal.show();
    },
    
    closeStatusModal() {
      this.$refs.statusUpdateModal.hide();
      this.selectedMeeting = null;
      this.statusUpdateData = {
        meeting_id: null,
        status: '',
        cancellation_reason: ''
      };
    },
    
    async updateMeetingStatus() {
      if (!this.isValidStatusUpdate) {
        this.alert('Please fill all required fields', 'warning');
        return;
      }
      
      let ref = this;
      let jq = this.jq();
      
      try {
        this.statusUpdating = true;
        
        const url = ref.apiUrl('api/v1/client/meeting/update-meeting-status');
        
        let res = await jq.post(url, this.statusUpdateData);
        
        this.alert(res.msg || 'Status updated successfully', 'success');
        this.closeStatusModal();
        
        // Refresh the list
        this.getListData();
        
      } catch (error) {
        this.alert(ref.err_msg(error), 'error');
      } finally {
        this.statusUpdating = false;
      }
    },
    
    // Set active filter
    setFilter(filterType) {
      this.currentFilter = filterType;
      this.filters.filter_type = filterType;
      this.pagination.currentPage = 1;
      this.getListData();
    },

    manageAttendance(item) {
      this.$router.push(`/meeting/meetings/attendance/${this.hash_id(item.id)}`);
    },

    manageAgenda(item) {
      this.$router.push(`/meeting/meetings/agenda/${this.hash_id(item.id)}`);
    },

    getAttendanceButtonClass(item) {
      return item.status === 'scheduled' ? 'btn-disabled' : '';
    },

    getAgendaButtonClass(item) {
      return item.status === 'cancelled' ? 'btn-disabled' : '';
    },

    copyMeetingLink(item) {
      const link = item.online_meeting_link || '#';
      
      navigator.clipboard.writeText(link)
        .then(() => {
          this.alert('Meeting link copied to clipboard!');
        })
        .catch(err => {
          console.error('Failed to copy: ', err);
        });
    },
    
    searchData() {
      this.getListData();
    },
    
    async getListData() {
      let ref = this;
      let jq = ref.jq();

      try {
        ref.wait_me('.wait_me_list_data')
        
        const params = {
          page: this.pagination.currentPage,
          per_page: this.pagination.perPage,
          ...this.filters
        };
        
        let res = await jq.get(ref.apiUrl("api/v1/client/meeting/meeting_list"), params);
        this.listData = res.data.data
        this.paginationData(res.data)
      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      } finally {
        ref.wait_me('.wait_me_list_data', 'hide')
      }
    },
    
    formatMeetingType(type) {
      const types = {
        '1': 'Online',
        '3': 'External',
        'client': 'Client',
        'board': 'Board',
        'departmental': 'Departmental'
      };
      return types[type] || type;
    },
    
    formatStatus(status) {
      const statuses = {
        'scheduled': 'Scheduled',
        'ongoing': 'Ongoing',
        'completed': 'Completed',
        'cancelled': 'Cancelled'
      };
      return statuses[status] || status;
    },
    
    getStatusBadgeClass(status) {
      const classes = {
        'scheduled': 'badge rounded-pill bg-warning text-dark',
        'ongoing': 'badge rounded-pill bg-info text-white',
        'completed': 'badge rounded-pill bg-success text-white',
        'cancelled': 'badge rounded-pill bg-danger text-white'
      };
      return classes[status] || 'badge rounded-pill bg-secondary text-white';
    },
    
    formatDate(dateString) {
      if (!dateString) return '';
      
      const date = new Date(dateString);
      const day = date.getDate();
      const month = date.toLocaleString('en-US', { month: 'short' });
      const year = date.getFullYear();

      return `${day} ${month} ${year}`;
    },
      
    truncateText(text, length) {
      if (!text) return '';
      if (text.length <= length) return text;
      return text.substring(0, length) + '...';
    },
    
    viewMeeting(item) {
      this.$router.push(`/meeting/meetings/details/${this.hash_id(item.id)}`);
    },
    
    editMeeting(item) {
      this.$router.push(`/meeting/meetings/add-or-update-meeting/${this.hash_id(item.id)}`);
    },

    deleteMeeting: function(note){
      let ref=this;

      Swal.fire({
        title: 'Delete Confirmation?',
        text: "Press 'Delete' to confirm.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#aaa',
        confirmButtonText: 'Delete'
      }).then((result)=>{
        if (result.isConfirmed){
          ref.confirm_delete_note(note);
        }
      });
    },
    
    confirm_delete_note: async function(note){
      let ref=this;
      let jq=this.jq();
      let url=ref.apiUrl('api/v1/client/meeting/delete_meeting');

      let form_data={
        id: note.id
      }

      try {
        let res=await jq.post(url, form_data);
        ref.alert(res.msg);
        this.getListData();
      }catch(error){
        ref.alert(ref.err_msg(error), 'error');
      }
    },
    
    async sendInvitation(item) {
      try {
        let ref=this;
        let jq = this.jq();
        let url=ref.apiUrl('api/v1/client/meeting/send-invitation');

        let form_data={
          id: item.id
        }

        let res=await jq.post(url, form_data);
        ref.alert(res.msg);
        this.getListData();
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      }
    },
    
    addParticipant(item) {
      this.$router.push(`/meeting/meetings/participants/${this.hash_id(item.id)}`);
    },
      
    paginationData(data) {
      this.pagination.currentPage = data.current_page;
      this.pagination.perPage = data.per_page;
      this.pagination.totalRows = data.total;
      this.pagination.slOffset = (data.current_page - 1) * data.per_page + 1;
      this.pagination.from = data.from || ((data.current_page - 1) * data.per_page + 1);
      this.pagination.to = data.to || Math.min(data.current_page * data.per_page, data.total);
    }
  },
  created: function () {
    this.setup_urls();
  },
  mounted() {
    this.getListData();
  }
}
</script>

<style scoped>
.table {
  font-size: 14px;
}

.btn-sm-custom {
  padding: 5px 12px;
  font-size: 13px;
}

.badge {
  font-size: 11px;
}

.simple-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.simple-badges .badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.875rem;
  text-decoration: none;
}

.host { background: #007bff; color: white; }
.participants { background: #343a40; color: white; }
.confirmed { background: #28a745; color: white; }
.join-online { background: #ffc107; color: black; }

.btn-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-disabled:hover {
  background-color: inherit;
  border-color: inherit;
}

.d-flex .btn-sm {
  padding: 4px 8px;
  margin: 0 2px;
}

/* Filter buttons styling */
.btn-group .btn-sm {
  margin: 0 1px;
  padding: 4px 10px;
}

.btn-group .btn-sm i {
  font-size: 0.85rem;
}

.btn-icon-hover {
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #dee2e6;
  background: transparent;
  color: #6c757d;
  transition: all 0.2s ease;
}

.btn-hover-info:hover {
  background-color: #17a2b8;
  border-color: #17a2b8;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(23, 162, 184, 0.2);
}

.btn-hover-warning:hover {
  background-color: #ffc107;
  border-color: #ffc107;
  color: #212529;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(255, 193, 7, 0.2);
}

.btn-hover-primary:hover {
  background-color: #007bff;
  border-color: #007bff;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 123, 255, 0.2);
}

.btn-hover-success:hover {
  background-color: #28a745;
  border-color: #28a745;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(40, 167, 69, 0.2);
}

.btn-hover-danger:hover {
  background-color: #dc3545;
  border-color: #dc3545;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(220, 53, 69, 0.2);
}

.btn-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-disabled:hover {
  transform: none !important;
  box-shadow: none !important;
}

.present { 
  background: #28a745; 
  color: white; 
}
.late { 
  background: #ffc107; 
  color: #212529; 
}
.absent { 
  background: #dc3545; 
  color: white; 
}

.simple-badges .badge i {
  margin-right: 3px;
  font-size: 10px;
}

.attendance-stats {
  background: #343a40;
  color: white;
  font-weight: normal;
}

.attendance-stats .text-success {
  color: #28a745 !important;
}

.attendance-stats .text-warning {
  color: #ffc107 !important;
}

.attendance-stats .text-danger {
  color: #dc3545 !important;
}
</style>