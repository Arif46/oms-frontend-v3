<template>
  <main-layout>
    <!-- Simplified Breadcrumb -->
    <nav class="mb-4">
      <ol class="breadcrumb mb-0">
        <li class="breadcrumb-item">
          <a href="#" @click.prevent="$router.push('/newsletter/newsletters')">Newsletters</a>
        </li>
        <li class="breadcrumb-item active">Details</li>
      </ol>
    </nav>

    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Newsletter Details</h5>
        <button @click="$router.push('/crm/newsletter/list')" class="btn btn-outline-secondary btn-sm">
          ← Back to Newsletters
        </button>
      </div>

      <div class="card-body">
        <div v-if="newsletter">
          <!-- Main Header with Status -->
          <!-- <div class="mb-4 d-flex justify-content-between align-items-start">
            <div>
              <h4 class="text-primary mb-2">{{ newsletter.subject }}</h4>
              <p class="text-muted mb-0">Broadcast ID: {{ newsletter.broadcast_id || newsletter.id }}</p>
            </div>
            <span :class="getStatusBadgeClass(newsletter.status)" class="badge fs-6 p-2">
              {{ formatStatus(newsletter.status) }}
            </span>
          </div> -->

          <!-- Info Cards Layout -->
          <div class="row g-4">
            <!-- Email Information Card -->
            <div class="col-lg-6">
              <div class="card h-100 border">
                <div class="card-header bg-light">
                  <h6 class="mb-0">Email Information</h6>
                </div>
                <div class="card-body">
                  <div class="info-list">
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 100px; font-size: 0.9rem;">
                        Created:
                      </span>
                      <span class="text-dark">{{ formatDate(newsletter.created_at) }}</span>
                    </div>
                    
                  
                    
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 100px; font-size: 0.9rem;">
                        From:
                      </span>
                      <span class="text-dark">{{ newsletter.from_email || '' }}  </span>
                    </div>
                    
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 100px; font-size: 0.9rem;">
                        To:
                      </span>
                      <span class="text-dark">{{ group_names_string || 'All Contacts' }}</span>
                    </div>
                    
                    <div class="info-item d-flex align-items-start">
                      <span class="me-3" style="min-width: 100px; font-size: 0.9rem;">
                        Subject:
                      </span>
                      <span class="text-dark flex-grow-1">{{ newsletter.subject }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Send Progress Card -->
            <div class="col-lg-6">
              <div class="card h-100 border">
                <div class="card-header bg-light">
                  <h6 class="mb-0">Send Progress</h6>
                </div>
                <div class="card-body">
                  <div class="info-list">
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 100px; font-size: 0.9rem;">
                        Current Status:
                      </span>
                      <span :class="getProgressStatusClass(newsletter.sent_at == null ? 'pending' : 'done')">
                        {{ newsletter.sent_at == null ? 'Draft' : 'Sent' }}
                      </span>
                    </div>
                    
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 100px; font-size: 0.9rem;">
                        Start Time:
                      </span>
                      <span class="text-dark">{{ formatDateTime(newsletter.start_time) || 'Not started' }}</span>
                    </div>
                    
                    <div class="info-item d-flex align-items-center mb-3">
                      <span class="me-3" style="min-width: 100px; font-size: 0.9rem;">
                        End Time:
                      </span>
                      <span class="text-dark">{{ formatDateTime(newsletter.end_time) || 'In progress' }}</span>
                    </div>
                    
                    
                    <div class="info-item d-flex align-items-center">
                      <span class="me-3" style="min-width: 100px; font-size: 0.9rem;">
                        Emails Sent:
                      </span>
                      <span class="badge bg-success">{{ newsletter.tot_delivery_emails || 0 }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Broadcast Stats Section with Progress Bars -->
          <div class="row mt-4">
            <div class="col-12">
              <div class="card border">
                <div class="card-header bg-light">
                  <h6 class="mb-0">Broadcast Statistics</h6>
                </div>
                <div class="card-body">
                  <!-- Delivery Rate Progress Bar -->
                  <div class="mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <div>
                        <span class="fw-medium">Delivery Rate</span>
                      </div>
                      <div>
                        <span class="fw-bold">{{ newsletter.tot_delivery_emails || 0 }}</span>
                        <span class="text-muted"> / {{ newsletter.total_recipients || 0 }} delivered</span>
                      </div>
                    </div>
                    <div class="progress" style="height: 25px;">
                      <div class="progress-bar bg-primary" 
                           role="progressbar" 
                           :style="{ width: getDeliveryRate() + '%' }"
                           :aria-valuenow="getDeliveryRate()" 
                           aria-valuemin="0" 
                           aria-valuemax="100">
                        {{ getDeliveryRate() }}%
                      </div>
                    </div>
                  </div>

                  <!-- Open Rate Progress Bar -->
                  <div class="mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <div>
                        <span class="fw-medium">Open Rate</span>
                      </div>
                      <div>
                        <span class="fw-bold">{{ newsletter.tot_open_emails || 0 }}</span>
                        <span class="text-muted"> / {{ newsletter.tot_delivery_emails || 0 }} unique opens</span>
                      </div>
                    </div>
                    <div class="progress" style="height: 25px;">
                      <div class="progress-bar bg-success" 
                           role="progressbar" 
                           :style="{ width: getOpenRate() + '%' }"
                           :aria-valuenow="getOpenRate()" 
                           aria-valuemin="0" 
                           aria-valuemax="100">
                        {{ getOpenRate() }}%
                      </div>
                    </div>
                     
                  </div>

                  <!-- Click Rate (CTR) Progress Bar -->
                  <div class="mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <div>
                        <span class="fw-medium">Click-Through Rate (CTR)</span>
                      </div>
                      <div>
                        <span class="fw-bold">{{ newsletter.tot_click_emails || 0 }}</span>
                        <span class="text-muted"> clicks</span>
                      </div>
                    </div>
                    <div class="progress" style="height: 25px;">
                      <div class="progress-bar bg-info" 
                           role="progressbar" 
                           :style="{ width: getClickRate() + '%' }"
                           :aria-valuenow="getClickRate()" 
                           aria-valuemin="0" 
                           aria-valuemax="100">
                        {{ getClickRate() }}%
                      </div>
                    </div>
                  </div>

                  <!-- Unopen Rate Progress Bar -->
                  <div class="mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <div>
                        <i class="bx bx-mailbox text-warning me-1"></i>
                        <span class="fw-medium">Unopen Rate</span>
                      </div>
                      <div>
                        <span class="fw-bold">{{ getUnopenCount() }}</span>
                        <span class="text-muted"> unopened</span>
                      </div>
                    </div>
                    <div class="progress" style="height: 25px;">
                      <div class="progress-bar bg-warning" 
                           role="progressbar" 
                           :style="{ width: getUnopenRate() + '%' }"
                           :aria-valuenow="getUnopenRate()" 
                           aria-valuemin="0" 
                           aria-valuemax="100">
                        {{ getUnopenRate() }}%
                      </div>
                    </div>
                  </div>

              

                  <!-- Summary Stats Row -->
                  <div class="row mt-4 pt-3 border-top">
                    <div class="col-md-3 text-center">
                      <div class="stats-summary">
                        <div class="text-muted small">Total Recipients</div>
                        <div class="fs-5 fw-bold">{{ newsletter.total_recipients || 0 }}</div>
                      </div>
                    </div>
                    <div class="col-md-3 text-center">
                      <div class="stats-summary">
                        <div class="text-muted small">Total Delivered</div>
                        <div class="fs-5 fw-bold text-primary">{{ newsletter.tot_delivery_emails || 0 }}</div>
                      </div>
                    </div>
                    <div class="col-md-3 text-center">
                      <div class="stats-summary">
                        <div class="text-muted small">Total Opened</div>
                        <div class="fs-5 fw-bold text-success">{{ newsletter.tot_open_emails || 0 }}</div>
                      </div>
                    </div>
                    <div class="col-md-3 text-center">
                      <div class="stats-summary">
                        <div class="text-muted small">Total Clicks</div>
                        <div class="fs-5 fw-bold text-warning">{{ newsletter.tot_click_emails || 0 }}</div>
                      </div>
                    </div>
                  </div>

                  <!-- Error Message -->
                  <div v-if="newsletter.errors" class="alert alert-warning mt-3 mb-0">
                    <i class="bx bx-error me-2"></i>
                    {{ newsletter.errors }}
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
          <p class="text-muted mt-2">Loading newsletter details...</p>
        </div>
      </div>
    </div>
  </main-layout>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';

export default {
  name: 'NewsletterDetails',
  components: { MainLayout },

  data() {
    return {
      newsletter: null,
      group_names_string: '',
      // Sample data structure for demonstration
      sampleNewsletter: {
        id: 1,
        broadcast_id: 'BC_20260518_001',
        subject: 'Hidden Budget Traps: 3 New Articles You Need to Read',
        status: 'completed',
        progress_status: 'done',
        created_at: '2026-05-17 18:34:00',
        scheduled_date: '2026-05-18',
        scheduled_time: '14:00:00',
        scheduled_timezone: 'Australia/Sydney',
        from_name: 'Investax Reception',
        from_email: 'insights@investax.au',
        recipient_type: 'All Contacts',
        start_time: '2026-05-18 10:00:00',
        end_time: '2026-05-18 10:00:00',
        emails_pending: 0,
        emails_sent: 1245,
        total_delivered: 1226,
        opens_unique: 582,
        opens_total: 582,
        clicks: 63,
        unopened_percentage: 52.5,
        opt_ins: 0,
        opt_outs: 3,
        complaints: 0,
        complaints_percentage: 0,
        errors: null
      }
    }
  },

  created: function() {
    this.setup_urls();
  },

  mounted() {
    if (this.$route.params.id) {
      const newsletterID = this.hash_id(this.$route.params.id, false)[0];
      this.getNewsletterDetails(newsletterID);
    }
  },

  methods: {
    // ==================== API METHODS (To be implemented later) ====================
    
    async getNewsletterDetails(id) {
      try {
        // TODO: Implement API call
        const res = await this.jq().get(
           this.apiUrl("api/v1/client/ajax/get_newsletter_information"),
           { id }
         );
        this.group_names_string = res.data.group_names_string;
        this.newsletter = res.data.newsletter;
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
        this.$router.push('/crm/newsletter/list');
      }
    },
    
  
    // ==================== HELPER METHODS ====================
    
    formatStatus(status) {
      var map = {
        draft: 'Draft',
        scheduled: 'Scheduled',
        sending: 'Sending',
        completed: 'Completed',
        cancelled: 'Cancelled',
        failed: 'Failed'
      };
      return map[status] || status;
    },
    
    getStatusBadgeClass(status) {
      var map = {
        draft: 'bg-secondary',
        scheduled: 'bg-warning',
        sending: 'bg-info',
        completed: 'bg-success',
        cancelled: 'bg-danger',
        failed: 'bg-danger'
      };
      return 'badge ' + (map[status] || 'bg-secondary');
    },
    
    formatProgressStatus(status) {
      var map = {
        pending: 'Pending',
        processing: 'Processing',
        done: 'Completed',
        failed: 'Failed'
      };
      return map[status] || status;
    },
    
    getProgressStatusClass(status) {
      var map = {
        pending: 'text-warning',
        processing: 'text-info',
        done: 'text-success',
        failed: 'text-danger'
      };
      return map[status] || 'text-muted';
    },
    
    formatDate(dateString) {
      if (!dateString) return '';
      var d = new Date(dateString);
      return d.toLocaleDateString('en-GB', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    },
    
    formatDateTime(dateString) {
      if (!dateString) return '';
      var d = new Date(dateString);
      return d.toLocaleString('en-GB', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    },
    
    formatScheduledTime(newsletter) {
      if (!newsletter) return '';
      if (newsletter.scheduled_date && newsletter.scheduled_time) {
        return this.formatDate(newsletter.scheduled_date) + ' ' + newsletter.scheduled_time.substring(0, 5) + ' in the ' + (newsletter.scheduled_timezone || 'Australia/Sydney') + ' timezone';
      }
      return 'Not scheduled';
    },
    
    // Progress Bar Calculation Methods
    getDeliveryRate() {
      if (!this.newsletter || !this.newsletter.tot_delivery_emails || this.newsletter.tot_delivery_emails === 0) {
        return 0;
      }
      var rate = (this.newsletter.tot_delivery_emails / this.newsletter.total_recipients) * 100;
      return Math.round(rate);
    },
    
    getOpenRate() {
      if (!this.newsletter || !this.newsletter.tot_delivery_emails || this.newsletter.tot_delivery_emails === 0) {
        return 0;
      }
      var rate = (this.newsletter.tot_open_emails / this.newsletter.tot_delivery_emails) * 100;
      return Math.round(rate);
    },
    
    getClickRate() {
      if (!this.newsletter || !this.newsletter.tot_delivery_emails || this.newsletter.tot_delivery_emails === 0) {
        return 0;
      }
      var rate = (this.newsletter.tot_click_emails / this.newsletter.tot_delivery_emails) * 100;
      return Math.round(rate);
    },
    
    getUnopenRate() {
      if (!this.newsletter || !this.newsletter.tot_delivery_emails || this.newsletter.tot_delivery_emails === 0) {
        return 0;
      }
      return 100 - this.getOpenRate();
    },
    
    getUnopenCount() {
      if (!this.newsletter || !this.newsletter.tot_delivery_emails) {
        return 0;
      }
      return this.newsletter.tot_delivery_emails - (this.newsletter.tot_open_emails || 0);
    },
    
    getOptOutRate() {
      if (!this.newsletter || !this.newsletter.total_delivered || this.newsletter.total_delivered === 0) {
        return 0;
      }
      var rate = (this.newsletter.opt_outs / this.newsletter.total_delivered) * 100;
      return Math.round(rate);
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

.badge.fs-6 {
  font-size: 1rem !important;
}

.progress {
  background-color: #e9ecef;
  border-radius: 0.5rem;
  overflow: hidden;
}

.progress-bar {
  transition: width 0.6s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 500;
}

.stats-summary {
  padding: 0.5rem;
}

.stats-summary:hover {
  background-color: #f8f9fa;
  border-radius: 0.5rem;
}
</style>