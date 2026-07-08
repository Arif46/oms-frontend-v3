<template>
  <main-layout>
    <!-- Simplified Breadcrumb -->
    <nav class="mb-4">
      <ol class="breadcrumb mb-0">
        <li class="breadcrumb-item">
          <a href="#" @click.prevent="$router.push('/meeting/meetings')">Meetings</a>
        </li>
        <li class="breadcrumb-item active">Details</li>
      </ol>
    </nav>

    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Meeting Details</h5>
        <button @click="$router.push('/meeting/meetings')" class="btn btn-outline-secondary btn-sm">
          ← Back to Meetings
        </button>
      </div>

      <div class="card-body">
        <div v-if="meeting">
          <!-- Main Header with Status and Complete Button -->
          <div class="mb-4 d-flex justify-content-between align-items-start">
            <div>
              <h4 class="text-primary mb-2">{{ meeting.title }}</h4>
              <p class="text-muted mb-0">{{ meeting.description }}</p>
            </div>
            
            <!-- Status Badge and Complete Button -->
            <div class="d-flex align-items-center gap-2">
              <span :class="getStatusBadgeClass(meeting.status)" class="badge fs-6 p-2">
                {{ formatStatus(meeting.status) }}
              </span>
              
              <!-- Complete Meeting Button - Only show if not already completed or cancelled -->
              <button 
                v-if="meeting.status !== 'completed' && meeting.status !== 'cancelled'" 
                @click="confirmCompleteMeeting" 
                class="btn btn-success"
                :disabled="isUpdating"
              >
                <i class="bx bx-check-circle me-1"></i>
                {{ isUpdating ? 'Completing...' : 'Mark as Completed' }}
              </button>
            </div>
          </div>

          <!-- Info Cards Layout -->
          <div class="row g-4">
            <!-- Basic Info Card -->
            <div class="col-lg-6">
              <div class="card h-100 border">
                <div class="card-header bg-light">
                  <h6 class="mb-0">Meeting Information</h6>
                </div>
                <div class="card-body">
                  <div class="info-list">
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 80px; font-size: 0.9rem;">
                        Type:
                      </span>
                      <span class="text-dark">{{ formatMeetingType(meeting.meeting_type_id) }}</span>
                    </div>
                    
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 80px; font-size: 0.9rem;">
                        Date:
                      </span>
                      <span class="text-dark">{{ formatDate(meeting.meeting_date) }}</span>
                    </div>
                    
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 80px; font-size: 0.9rem;">
                        Time:
                      </span>
                      <span class="text-dark">{{ meeting.start_time }} - {{ meeting.end_time }}</span>
                    </div>
                    
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 80px; font-size: 0.9rem;">
                        Duration:
                      </span>
                      <span class="text-dark">{{ meeting.duration_minutes }} minutes</span>
                    </div>
                    
                    <div class="info-item d-flex align-items-center">
                      <span class="me-3" style="min-width: 80px; font-size: 0.9rem;">
                        Host:
                      </span>
                      <span class="text-dark">{{ meeting.host_name }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Location Card -->
            <div class="col-lg-6">
              <div class="card h-100 border">
                <div class="card-header bg-light">
                  <h6 class="mb-0">Location Details</h6>
                </div>
                <div class="card-body">
                  <div v-if="meeting.conference_room" class="info-item mb-3">
                    <div class="text-muted small">Room</div>
                    <div class="fw-medium">{{ meeting.conference_room }}</div>
                  </div>
                  
                  <div v-if="meeting.external_meeting_location" class="info-item mb-3">
                    <div class="text-muted small">External Location</div>
                    <div class="fw-medium">{{ meeting.external_meeting_location }}</div>
                  </div>
                  
                  <div v-if="meeting.online_meeting_link" class="info-item">
                    <div class="text-muted small mb-1">Online Meeting Link</div>
                    <a :href="meeting.online_meeting_link" target="_blank" 
                       class="btn btn-sm btn-outline-primary d-inline-flex align-items-center">
                      <i class="bx bx-video me-1"></i> Join Meeting
                    </a>
                  </div>
                  
                  <div v-if="!meeting.conference_room && !meeting.external_meeting_location && !meeting.online_meeting_link"
                       class="text-muted text-center py-3">
                    No location specified
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Participants Section -->
          <div class="row mt-4">
            <div class="col-12">
              <div class="card border">
                <div class="card-header bg-light d-flex justify-content-between align-items-center flex-wrap gap-2">
                  <h6 class="mb-0">Participants</h6>
                  <div class="d-flex align-items-center gap-2 flex-wrap">
                    <!-- Total Participants -->
                    <span class="badge bg-secondary me-1">
                      Total: {{ meeting.participants && meeting.participants.length || 0 }}
                    </span>
                    
                    <!-- Present Count -->
                    <span class="badge bg-success">
                      <i class="bx bx-check-circle me-1"></i>
                      Present: {{ getAttendanceCount('present') }}
                    </span>
                    
                    <!-- Late Count -->
                    <span class="badge bg-warning text-dark">
                      <i class="bx bx-time me-1"></i>
                      Late: {{ getAttendanceCount('late') }}
                    </span>
                    
                    <!-- Absent Count -->
                    <span class="badge bg-danger">
                      <i class="bx bx-x-circle me-1"></i>
                      Absent: {{ getAttendanceCount('absent') }}
                    </span>
                  </div>
                </div>

                <div class="card-body">
                  <div v-if="meeting.participants && meeting.participants.length > 0">
                    <div class="row">
                      <div v-for="(participant, index) in meeting.participants" :key="participant.id" 
                          class="col-md-6 col-lg-4 mb-3">
                        <div class="d-flex align-items-start p-2 rounded participant-card" 
                            :class="{ 'absent-card': participant.attendance_status === 'absent' }">
                          <!-- Avatar -->
                          <div class="flex-shrink-0">
                            <div class="avatar-sm rounded-circle bg-light d-flex align-items-center justify-content-center"
                                style="width: 40px; height: 40px;">
                              <span class="text-muted">{{ getInitials(participant.participant_name) }}</span>
                            </div>
                          </div>
                          
                          <!-- Content area with name and attendance side by side -->
                          <div class="flex-grow-1 ms-3">
                            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
                              <!-- Name and role -->
                              <div>
                                <div class="fw-medium position-relative" 
                                    style="cursor: help;"
                                    v-if="participant.participant_designation"
                                    :title="participant.participant_designation">
                                  {{ participant.participant_name }}
                                </div>
                                <div class="fw-medium" v-else>
                                  {{ participant.participant_name }}
                                </div>
                                <div class="text-muted small">
                                  <span v-if="participant.role" class="badge bg-label-secondary me-2">
                                    {{ participant.role }}
                                  </span>
                                  <span>{{ participant.participant_email }}</span>
                                </div>
                              </div>
                              
                              <!-- Attendance select -->
                              <select class="form-select form-select-sm w-auto" 
                                v-model="participant.attendance_status"
                                @change="updateAttendance(participant)"
                                style="min-width: 100px;">
                                <option value="present">Present</option>
                                <option value="late">Late</option>
                                <option value="absent">Absent</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div v-else class="text-center py-4">
                    <div class="text-muted">
                      <i class="bx bx-user-x fs-4"></i>
                      <p class="mt-2 mb-0">No participants added</p>
                    </div>
                    <!-- Back button when no participants -->
                    <button @click="$router.push('/meeting/meetings')" class="btn btn-outline-secondary mt-3">
                      ← Back to Meetings
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Agenda Section -->
          <div class="row mt-4">
            <div class="col-12">
              <div class="card border">
                <div class="card-header bg-light d-flex justify-content-between align-items-center">
                  <h6 class="mb-0">Meeting Agenda</h6>
                  <button @click="openAgendaModal()" class="btn btn-sm btn-primary">
                    <i class="bx bx-plus me-1"></i> Add Agenda Item
                  </button>
                </div>
                <div class="card-body">
                  <div v-if="agendaItems && agendaItems.length > 0">
                    <div class="table-responsive">
                      <table class="table table-hover">
                        <thead>
                          <tr>
                            <th style="width: 85%">Description</th>
                            <th style="width: 10%">Created At</th>
                            <th style="width: 5%">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr v-for="item in agendaItems" :key="item.id">
                            <td>{{ item.description || '-' }}</td>
                            <td>{{ formatDate(item.created_at) }}</td>
                            <td>
                              <button @click="openAgendaModal(item)" class="btn btn-sm btn-outline-primary me-1" title="Edit">
                                <i class="bx bx-edit"></i>
                              </button>
                              <button @click="deleteAgendaItem(item.id)" class="btn btn-sm btn-outline-danger" title="Delete">
                                <i class="bx bx-trash"></i>
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div v-else class="text-center py-4">
                    <div class="text-muted">
                      <i class="bx bx-list-ul fs-4"></i>
                      <p class="mt-2 mb-0">No agenda items added yet</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        <!-- minute -->
        <div class="row mt-4">
          <div class="col-12">
            <div class="card border">
              <div class="card-header bg-light d-flex justify-content-between align-items-center">
                <h6 class="mb-0">Meeting Minutes</h6>
                <button @click="openMinuteModal()" class="btn btn-sm btn-primary">
                  <i class="bx bx-plus me-1"></i> Add Minute
                </button>
              </div>
              <div class="card-body">
                <div v-if="meetingMinutes && meetingMinutes.length > 0">
                  <div class="table-responsive">
                    <table class="table table-hover">
                      <thead>
                        <tr>
                          <th style="width: 55%">Description</th>
                          <th style="width: 25%">Attachments</th>
                          <th style="width: 10%">Created At</th>
                          <th style="width: 10%">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="minute in meetingMinutes" :key="minute.id">
                          <td style="width: 55%">{{ minute.description || '-' }}</td>
                          <td style="width: 25%">
                            <!-- Check if aws_media exists and is an object with data -->
                            <div v-if="minute.aws_media && typeof minute.aws_media === 'object' && Object.keys(minute.aws_media).length > 0">
                              <!-- Handle single attachment object -->
                              <div class="mb-1">
                                <a :href="minute.aws_media.document_url" download target="_blank" class="btn btn-sm btn-link p-0 text-decoration-none d-inline-flex align-items-center">
                                  <i class="bx bx-file me-1"></i>
                                  <span>{{ minute.aws_media.original_name || minute.aws_media.file_name || 'Attachment' }}</span>
                                  <i class="bx bx-download ms-1"></i>
                                </a>
                              </div>
                            </div>
                            <!-- Check for attachments array (if exists) -->
                            <div v-else-if="minute.attachments && minute.attachments.length > 0">
                              <div v-for="(attachment, attIndex) in minute.attachments" :key="attIndex" class="mb-1">
                                <a :href="attachment.document_url" download target="_blank" class="btn btn-sm btn-link p-0 text-decoration-none d-inline-flex align-items-center">
                                  <i class="bx bx-file me-1"></i>
                                  {{ attachment.original_name || attachment.file_name || 'Attachment' }}
                                </a>
                              </div>
                            </div>
                            <span v-else class="text-muted">No attachments</span>
                          </td>
                          <td style="width: 10%">{{ formatDate(minute.created_at) }}</td>
                          <td style="width: 10%">
                            <button @click="openMinuteModal(minute)" class="btn btn-sm btn-outline-primary me-1" title="Edit">
                              <i class="bx bx-edit"></i>
                            </button>
                            <button @click="deleteMinute(minute.id)" class="btn btn-sm btn-outline-danger" title="Delete">
                              <i class="bx bx-trash"></i>
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div v-else class="text-center py-4">
                  <div class="text-muted">
                    <i class="bx bx-note fs-4"></i>
                    <p class="mt-2 mb-0">No meeting minutes added yet</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        </div>

        <!-- Loading State -->
        <div v-else class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <p class="text-muted mt-2">Loading meeting details...</p>
        </div>
      </div>
    </div>

    <!-- Agenda Modal -->
    <div class="modal fade" id="agendaModal" tabindex="-1" data-bs-backdrop="static">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditingAgenda ? 'Edit Agenda Item' : 'Add Agenda Item' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveAgendaItem">
              <div class="mb-3">
                <label class="form-label">Description *</label>
                <textarea class="form-control" rows="4" v-model="currentAgendaItem.description" required placeholder="Enter agenda description..."></textarea>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeAgendaModal">Cancel</button>
            <!-- <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button> -->
            <button type="button" class="btn btn-primary" @click="saveAgendaItem" :disabled="isSaving">
              {{ isSaving ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Meeting Minutes Modal with Attachment Support -->
    <div class="modal fade" id="minuteModal" tabindex="-1" data-bs-backdrop="static">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditingMinute ? 'Edit Meeting Minute' : 'Add Meeting Minute' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveMinute">
              <div class="mb-3">
                <label class="form-label">Description *</label>
                <textarea class="form-control" rows="5" v-model="currentMinute.description" required placeholder="Enter meeting minutes description..."></textarea>
              </div>
              
              <!-- Attachments Section -->
              <div class="mb-3">
                <label class="form-label">Attachments</label>
                <input type="file" @change="setMinuteAttachments($event)" ref="minuteFileInput" multiple class="form-control">
                <small class="text-muted">You can upload multiple files (PDF, DOC, DOCX, XLS, XLSX, JPG, PNG)</small>
              </div>
              
              <!-- New Attachment Files List -->
              <div v-for="(attachmentItem, index) in currentMinute.attachmentFiles" :key="'new-'+index" class="mb-2">
                <div class="d-flex align-items-center">
                  <p class="mb-0 font-size-13">{{ `${index+1}. ${attachmentItem.name}` }}</p>
                  <button type="button" class="btn btn-danger btn-xs ml-2" @click="removeMinuteAttachment(index)">
                    <i class="fa fa-minus"></i>
                  </button>
                </div>
              </div>
              
              <!-- Existing Attachments List -->
              <div v-for="(item, index) in currentMinute.existingAttachments" :key="'existing-'+index" class="mb-2">
                <div class="d-flex align-items-center">
                  <p class="mb-0 font-size-13">{{ `${index+1}. ${item.original_name || item.file_name}` }}</p>
                  <a :href="item.document_url" download="download" target="_blank" class="ml-2">
                    <button type="button" class="btn btn-default btn-sm">
                      <i class="fa fa-file mr-50 text-primary"></i> Download
                    </button>
                  </a>
                  <button type="button" class="btn btn-danger btn-xs ml-2" @click="deleteMinuteAttachment(item)">
                    <i class="fa fa-minus"></i>
                  </button>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeMinuteModal">Cancel</button>
            <!-- <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button> -->
            <button type="button" class="btn btn-primary" @click="saveMinute" :disabled="isSaving">
              {{ isSaving ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </main-layout>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Swal from 'sweetalert2';
import { Modal } from 'bootstrap';

export default {
  name: 'MeetingDetails',
  components: { MainLayout },

  data() {
    return {
      meeting: null,
      isSaving: false,
      isUpdating: false,
      hasUnsavedChanges: false,
      
      // Agenda Data
      agendaItems: [],
      currentAgendaItem: {
        id: null,
        description: ''
      },
      isEditingAgenda: false,
      
      // Meeting Minutes Data
      meetingMinutes: [],
      currentMinute: {
        id: null,
        description: '',
        attachmentFiles: [], // New files to upload
        existingAttachments: [], // Existing attachments from server
        attachmentsToDelete: [] // Track attachments to delete
      },
      isEditingMinute: false,
      
      // Modals
      agendaModal: null,
      minuteModal: null
    }
  },

  methods: {
    async getMeetingDetails(id) {
      try {
        const res = await this.jq().get(
          this.apiUrl("api/v1/client/meeting/get_meeting_by_id"),
          { id }
        );
        console.log('data', res.data)
          // Check if meeting data is null or undefined
        if (res.data == null) {
            this.alert('You are not authorized', 'warning');
            this.$router.push('/meeting/meetings');
            return;
        }

        this.meeting = res.data.meeting;
        
        // Initialize attendance_status if not set
        if (this.meeting.participants) {
          this.meeting.participants.forEach(p => {
            if (!p.attendance_status) {
              p.attendance_status = 'present'; // Default to present
            }
          });
        }
        
        // Load agenda and minutes after meeting is loaded
        await this.loadAgenda();
        await this.loadMinutes();
        
        this.hasUnsavedChanges = false;
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      }
    },

    // ==================== AGENDA METHODS ====================
    
    async loadAgenda() {
      try {
        const meeting_id = this.hash_id(this.$route.params.id, false)[0];
        const res = await this.jq().get(
          this.apiUrl("api/v1/client/meeting/agenda"),
          { meeting_id: meeting_id }
        );
        this.agendaItems = res.data.agenda_items || [];
      } catch (error) {
        console.error('Error loading agenda:', error);
        this.agendaItems = [];
      }
    },

    getAttendanceCount(status) {
      if (!this.meeting.participants || this.meeting.participants.length === 0) {
        return 0;
      }
      return this.meeting.participants.filter(p => p.attendance_status === status).length;
    },
    
    openAgendaModal(item = null) {
      if (item) {
        this.isEditingAgenda = true;
        this.currentAgendaItem = {
          id: item.id,
          description: item.description || ''
        };
      } else {
        this.isEditingAgenda = false;
        this.currentAgendaItem = {
          id: null,
          description: ''
        };
      }
      this.agendaModal.show();
    },
    
    async saveAgendaItem() {
      if (!this.currentAgendaItem.description) {
        this.alert('Please enter a description', 'error');
        return;
      }
      
      try {
        this.isSaving = true;
        const meeting_id = this.hash_id(this.$route.params.id, false)[0];
        
        const agendaData = {
          meeting_id: meeting_id,
          description: this.currentAgendaItem.description
        };
        
        const url = this.isEditingAgenda 
          ? 'api/v1/client/meeting/update_agenda_item'
          : 'api/v1/client/meeting/add_agenda_item';
        
        if (this.isEditingAgenda) {
          agendaData.id = this.currentAgendaItem.id;
        }
        
        const res = await this.jq().post(this.apiUrl(url), agendaData);
        
        this.alert(res.msg || 'Agenda item saved successfully', 'success');
        this.agendaModal.hide();
        await this.loadAgenda();
        this.hasUnsavedChanges = false;
        
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      } finally {
        this.isSaving = false;
      }
    },
    
    async deleteAgendaItem(id) {
      const result = await Swal.fire({
        title: 'Delete Agenda Item?',
        text: 'Are you sure you want to delete this agenda item?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, Delete',
        cancelButtonText: 'Cancel'
      });
      
      if (result.isConfirmed) {
        try {
          const res = await this.jq().post(this.apiUrl('api/v1/client/meeting/delete_agenda_item'), {
            id: id
          });
          
          this.alert(res.msg || 'Agenda item deleted successfully', 'success');
          await this.loadAgenda();
          this.hasUnsavedChanges = false;
          
        } catch (error) {
          this.alert(this.err_msg(error), 'error');
        }
      }
    },
    
    // ==================== MEETING MINUTES METHODS WITH ATTACHMENTS ====================
    
    async loadMinutes() {
      try {
        const meeting_id = this.hash_id(this.$route.params.id, false)[0];
        const res = await this.jq().get(
          this.apiUrl("api/v1/client/meeting/get_meeting_minutes"),
          { meeting_id: meeting_id }
        );
        this.meetingMinutes = res.data.meeting_minutes || [];
        console.log('s', this.meetingMinutes)
      } catch (error) {
        console.error('Error loading minutes:', error);
        this.meetingMinutes = [];
      }
    },
    
    setMinuteAttachments(e) {
      const files = e.target.files;
      for (let i = 0; i < files.length; i++) {
        const attachmentFile = {
          file: files[i],
          name: files[i].name,
        };
        this.currentMinute.attachmentFiles.push(attachmentFile);
      }
      this.$refs.minuteFileInput.value = null;
    },
    
    removeMinuteAttachment(index) {
      this.currentMinute.attachmentFiles.splice(index, 1);
    },
    
    async deleteMinuteAttachment(attachment) {
      const result = await Swal.fire({
        title: 'Delete Attachment?',
        text: `Are you sure you want to delete "${attachment.original_name || attachment.file_name}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, Delete',
        cancelButtonText: 'Cancel'
      });
      
      if (result.isConfirmed) {
        // If attachment has an ID, mark it for deletion on server
        if (attachment.id) {
          this.currentMinute.attachmentsToDelete.push(attachment.id);
        }
        // Remove from existing attachments array
        const index = this.currentMinute.existingAttachments.findIndex(a => a.id === attachment.id);
        if (index !== -1) {
          this.currentMinute.existingAttachments.splice(index, 1);
        }
        
        this.alert('Attachment will be deleted when you save the minute', 'success');
      }
    },

    closeAgendaModal() {
      this.agendaModal.hide();
    },

    closeMinuteModal() {
      this.minuteModal.hide();
},
    
    openMinuteModal(minute = null) {
      // Reset minute data
      this.currentMinute = {
        id: null,
        description: '',
        attachmentFiles: [],
        existingAttachments: [],
        attachmentsToDelete: []
      };
      
      if (minute) {
        this.isEditingMinute = true;
        this.currentMinute.id = minute.id;
        this.currentMinute.description = minute.description || '';
        this.currentMinute.existingAttachments = minute.attachments || [];
      } else {
        this.isEditingMinute = false;
      }
      
      this.minuteModal.show();
    },
    
    async saveMinute() {
      if (!this.currentMinute.description) {
        this.alert('Please enter a description', 'error');
        return;
      }
      
      try {
        this.isSaving = true;
        const meeting_id = this.hash_id(this.$route.params.id, false)[0];
        
        // Create FormData for file uploads
        const formData = new FormData();
        formData.append('meeting_id', meeting_id);
        formData.append('description', this.currentMinute.description);
        
        if (this.isEditingMinute && this.currentMinute.id) {
          formData.append('id', this.currentMinute.id);
        }
        
        // Add attachments to delete
        if (this.currentMinute.attachmentsToDelete.length > 0) {
          formData.append('attachments_to_delete', JSON.stringify(this.currentMinute.attachmentsToDelete));
        }
        
        // Add new attachment files
        if (this.currentMinute.attachmentFiles.length > 0) {
          this.currentMinute.attachmentFiles.forEach((item, index) => {
            formData.append(`minute_files[${index}][attachment_file]`, item.file);
          });
        } else {
          formData.append('minute_files[0][attachment_file]', 0);
        }
        
        const url = this.isEditingMinute 
          ? 'api/v1/client/meeting/update_meeting_minute'
          : 'api/v1/client/meeting/add_meeting_minute';
        
        const res = await this.jq().ajax({
          url: this.apiUrl(url),
          data: formData,
          enctype: 'multipart/form-data',
          cache: false,
          contentType: false,
          processData: false,
          type: 'POST'
        });
        
        this.alert(res.msg || 'Meeting minute saved successfully', 'success');
        this.minuteModal.hide();
        await this.loadMinutes();
        this.hasUnsavedChanges = false;
        
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      } finally {
        this.isSaving = false;
      }
    },
    
    async deleteMinute(id) {
      const result = await Swal.fire({
        title: 'Delete Meeting Minute?',
        text: 'Are you sure you want to delete this meeting minute? All attachments will also be deleted.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, Delete',
        cancelButtonText: 'Cancel'
      });
      
      if (result.isConfirmed) {
        try {
          const res = await this.jq().post(this.apiUrl('api/v1/client/meeting/delete_meeting_minute'), {
            id: id
          });
          
          this.alert(res.msg || 'Meeting minute deleted successfully', 'success');
          await this.loadMinutes();
          this.hasUnsavedChanges = false;
          
        } catch (error) {
          this.alert(this.err_msg(error), 'error');
        }
      }
    },

    // ==================== ATTENDANCE METHODS ====================
    
    async updateAttendance(participant) {
      try {
        const meeting_id = this.hash_id(this.$route.params.id, false)[0];

        await this.jq().post(
          this.apiUrl("api/v1/client/meeting/update_attendance"),
          {
            meeting_id: meeting_id,
            participant_id: participant.id,
            attendance_status: participant.attendance_status
          }
        );

        this.alert('Attendance updated', 'success');

      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      }
    },

    // ==================== MEETING STATUS METHODS ====================
    
    confirmCompleteMeeting() {
      Swal.fire({
        title: 'Mark Meeting as Completed?',
        text: 'Are you sure you want to mark this meeting as completed?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#28a745',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, Complete it!',
        cancelButtonText: 'Cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          this.updateMeetingStatus();
        }
      });
    },
    
    async updateMeetingStatus() {
      const meeting_id = this.hash_id(this.$route.params.id, false)[0];
      
      const statusUpdateData = {
        meeting_id: meeting_id,
        status: 'completed',
        summary: 'Meeting completed',
        action_items: ''
      };
      
      try {
        this.isUpdating = true;
        
        const url = this.apiUrl('api/v1/client/meeting/update-meeting-status');
        
        let res = await this.jq().post(url, statusUpdateData);
        
        this.alert(res.msg || 'Meeting marked as completed successfully', 'success');
        
        // Refresh meeting details
        this.getMeetingDetails(meeting_id);
        
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      } finally {
        this.isUpdating = false;
      }
    },

    // ==================== HELPER METHODS ====================
    
    formatMeetingType(type) {
      const types = {
        '1': 'Online',
        '2': 'Conference Room',
        '3': 'External',
        'client': 'Client',
        'board': 'Board',
        'departmental': 'Departmental'
      };
      return types[type] || type;
    },

    formatStatus(status) {
      const map = {
        scheduled: 'Scheduled',
        ongoing: 'Ongoing',
        completed: 'Completed',
        cancelled: 'Cancelled'
      };
      return map[status] || status;
    },

    getStatusBadgeClass(status) {
      const map = {
        scheduled: 'bg-warning',
        ongoing: 'bg-info',
        completed: 'bg-success',
        cancelled: 'bg-danger'
      };
      return `badge ${map[status] || 'bg-secondary'}`;
    },

    formatDate(dateString) {
      if (!dateString) return '';
      const d = new Date(dateString);
      return d.toLocaleDateString('en-GB', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    },

    getInitials(name) {
      if (!name) return '?';
      return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
    }
  },

  created() {
    this.setup_urls();
    if (this.$route.params.id) {
      const meeting_id = this.hash_id(this.$route.params.id, false)[0];
      if (!meeting_id) {
        this.$router.push('/meeting/meetings');
        return;
      }
      this.getMeetingDetails(meeting_id);
    }
  },
  
  mounted() {
    // Initialize Bootstrap modals
    this.agendaModal = new Modal(document.getElementById('agendaModal'));
    this.minuteModal = new Modal(document.getElementById('minuteModal'));
  },

  beforeRouteLeave(to, from, next) {
    if (this.hasUnsavedChanges) {
      Swal.fire({
        title: '⚠️ Unsaved Changes',
        html: 'You have unsaved changes.<br><br>Your changes will be lost if you leave this page.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#aaa',
        confirmButtonText: 'Yes, Leave Page',
        cancelButtonText: 'Stay on Page'
      }).then((result) => {
        if (result.isConfirmed) {
          next();
        } else {
          next(false);
        }
      });
    } else {
      next();
    }
  }
}
</script>

<style scoped>
.info-item {
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #f0f0f0;
}

.info-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.card {
  border: 1px solid #e0e0e0;
}

.card-header.bg-light {
  background-color: #f8f9fa !important;
  border-bottom: 1px solid #e0e0e0;
}

.avatar-sm {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  font-size: 14px;
}

.badge.fs-6 {
  font-size: 1rem !important;
}

.table th {
  font-weight: 600;
  font-size: 0.85rem;
}

.table td {
  vertical-align: middle;
}

.participant-card {
  transition: all 0.2s ease;
  border: 1px solid #e9ecef;
}

.participant-card:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transform: translateY(-1px);
}

.absent-card {
  background-color: #fff5f5 !important;
  border-left: 3px solid #dc3545;
}

.absent-card:hover {
  background-color: #ffe0e0 !important;
}

.btn-xs {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  line-height: 1.5;
  border-radius: 0.2rem;
}

.font-size-13 {
  font-size: 13px;
}
</style>