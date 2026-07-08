<template>
  <section class="">
    <main-layout>
      <!-- Gmail-style Breadcrumb -->
      <div class="gmail-breadcrumb mb-3">
        <div class="d-flex align-items-center">
          <i class="bx bx-menu me-2 text-secondary" style="font-size: 20px; cursor: pointer;"></i>
          <span class="text-secondary">Email</span>
          <i class='bx bxs-chevron-right mx-1 text-secondary' style="font-size: 14px;"></i>
          <span class="text-secondary">Inbox</span>
          <i class='bx bxs-chevron-right mx-1 text-secondary' style="font-size: 14px;"></i>
          <span class="text-dark fw-semibold">Email List</span>
        </div>
      </div>

      <div class="card shadow-sm" style="border-radius: 20px; border: none; overflow: hidden;">
        <!-- Gmail-style Header -->
        <div class="card-header bg-white border-0 py-3 px-4">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div class="d-flex align-items-center gap-3">
              <i class="bx bx-menu-alt-left fs-4 text-secondary"></i>
              <h5 class="mb-0 fw-semibold" style="color: #1f2a3e;">Inbox</h5>
              <span class="badge bg-light text-dark rounded-pill px-3">{{ pagination.totalRows }} total</span>
            </div>
            <button @click="refreshEmails" class="btn btn-light btn-sm rounded-pill px-3">
              <i class="bx bx-refresh me-1"></i> Refresh
            </button>
          </div>
        </div>

        <!-- Filter Chips (Gmail Style) -->
        <div class="px-4 pb-2">
          <div class="d-flex flex-wrap gap-2 align-items-center">
            <button 
              type="button" 
              class="btn btn-sm rounded-pill px-3"
              :class="currentFilter === 'all' ? 'btn-primary' : 'btn-light'"
              @click="setFilter('all')"
            >
              <i class="bx bx-inbox me-1"></i> All
            </button>
            <button 
              type="button" 
              class="btn btn-sm rounded-pill px-3"
              :class="currentFilter === 'unread' ? 'btn-primary' : 'btn-light'"
              @click="setFilter('unread')"
            >
              <i class="bx bx-envelope me-1"></i> Unread
            </button>
            <button 
              type="button" 
              class="btn btn-sm rounded-pill px-3"
              :class="currentFilter === 'read' ? 'btn-primary' : 'btn-light'"
              @click="setFilter('read')"
            >
              <i class="bx bx-envelope-open me-1"></i> Read
            </button>
            
            <!-- Account Filter Dropdown -->
            <div class="ms-2" style="min-width: 180px;">
              <select class="form-select form-select-sm rounded-pill bg-light" v-model="selectedAccount" @change="filterByAccount">
                <option value="">All Accounts</option>
                <option v-for="account in accounts" :key="account.id" :value="account.id">
                  {{ account.email }}
                </option>
              </select>
            </div>
          </div>
        </div>

        <!-- Gmail-style Search Bar -->
        <div class="px-4 mt-2 mb-3">
          <div class="position-relative">
            <i class="bx bx-search position-absolute start-0 top-50 translate-middle-y ms-3 text-secondary"></i>
            <input 
              type="text" 
              class="form-control rounded-pill py-2 ps-5 pe-4 bg-light border-0"
              style="font-size: 14px;"
              placeholder="Search mail..." 
              v-model="searchQuery"
              @keyup.enter="searchEmails"
            />
            <i v-if="searchQuery" 
               class="bx bx-x position-absolute end-0 top-50 translate-middle-y me-3 text-secondary cursor-pointer"
               style="cursor: pointer;"
               @click="clearSearch"></i>
          </div>
        </div>

        <!-- Email List Table (Gmail Style) -->
        <div class="wait_me_list_data">
          <div class="table-responsive">
            <table class="table table-hover mb-0" style="min-width: 800px;">
              <thead class="bg-light">
                <tr style="border-bottom: 1px solid #e9ecef;">
                  <th style="width: 40px;">
                    <div class="form-check">
                      <input type="checkbox" class="form-check-input" id="selectAll" @click="toggleSelectAll">
                    </div>
                  </th>
                  <th style="width: 200px;">From</th>
                  <th>Subject / Preview</th>
                  <th style="width: 130px;">Account</th>
                  <th style="width: 100px;">Date</th>
                  <th style="width: 100px;">Actions</th>
                </tr>
              </thead>
              <tbody v-if="listData && listData.length > 0">
                <tr 
                  v-for="(item, index) in listData" 
                  :key="item.id" 
                  :class="{ 'table-active': !item.is_seen }"
                  style="cursor: pointer;"
                  @click="viewEmail(item)"
                >
                  <td @click.stop>
                    <div class="form-check">
                      <input type="checkbox" class="form-check-input" v-model="selectedEmails" :value="item.id">
                    </div>
                  </td>
                  <td>
                    <div class="d-flex align-items-center gap-2">
                      <i class="bx bx-user-circle fs-4 text-secondary"></i>
                      <div>
                        <div :class="{ 'fw-bold': !item.is_seen }" style="font-size: 14px;">
                          {{ truncateText(item.from, 35) }}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div :class="{ 'fw-bold': !item.is_seen }" style="font-size: 14px; color: #1f2a3e;">
                      {{ truncateText(item.subject, 50) }}
                    </div>
                    <div class="small text-secondary mt-1" v-html="getTextPreview(item.body)"></div>
                  </td>
                  <td>
                    <span class="badge bg-light text-dark rounded-pill px-2 py-1" style="font-size: 11px;">
                      {{ item.email_account ? item.email_account.email.split('@')[0] : 'N/A' }}
                    </span>
                  </td>
                   
                  <td class="text-secondary small">
                    {{ formatDate(item.sent_at) }}
                  </td>
                  <td @click.stop>
                    <div class="d-flex gap-2">
                      <button class="btn btn-sm btn-link text-secondary p-0" 
                              v-tooltip="'Mark as Read/Unread'" 
                              @click="toggleReadStatus(item)">
                        <i :class="item.is_seen ? 'bx bx-envelope-open' : 'bx bx-envelope'" style="font-size: 18px;"></i>
                      </button>
                      <button class="btn btn-sm btn-link text-danger p-0" 
                              v-tooltip="'Delete'" 
                              @click="deleteEmail(item)">
                        <i class="bx bx-trash" style="font-size: 18px;"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
              <tbody v-else>
                <tr>
                  <td colspan="7" class="text-center py-5">
                    <div v-if="listData === null" class="text-secondary">
                      <i class="bx bx-loader-alt bx-spin fs-1"></i>
                      <div class="mt-2">Loading emails...</div>
                    </div>
                    <div v-else class="text-secondary">
                      <i class="bx bx-inbox fs-1"></i>
                      <div class="mt-2">No emails found</div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <!-- Pagination -->
        <div class="card-footer bg-white border-0 py-3 px-4">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div class="small text-secondary">
              Showing {{ pagination.from }} to {{ pagination.to }} of {{ pagination.totalRows }} entries
            </div>
            <b-pagination 
              size="sm" 
              v-model="pagination.currentPage" 
              :per-page="pagination.perPage" 
              :total-rows="pagination.totalRows" 
              @input="searchData"
              class="mb-0">
            </b-pagination>
          </div>
        </div>
      </div>

      <!-- Email Details Modal (Bootstrap Vue) -->
      <b-modal 
        id="email-details-modal" 
        ref="emailDetailsModal"
        :title="selectedEmail ? selectedEmail.subject : 'Email Details'" 
        hide-footer
        size="lg"
        class="email-modal"
      >
        <div class="modal-body p-0" v-if="selectedEmail">
          <!-- Gmail-style email header -->
          <div class="p-4 border-bottom bg-light">
            <div class="d-flex gap-3 mb-3">
              <div class="flex-shrink-0">
                <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 50px; height: 50px;">
                  <i class="bx bx-user fs-3"></i>
                </div>
              </div>
              <div class="flex-grow-1">
                <div class="fw-bold">{{ selectedEmail.from }}</div>
                <div class="small text-secondary">to {{ selectedEmail.email_account ? selectedEmail.email_account.email : 'me' }}</div>
              </div>
              <div class="text-end">
                <div class="small text-secondary">{{ formatDate(selectedEmail.sent_at, true) }}</div>
                <span :class="getStatusBadgeClass(selectedEmail.is_seen)" class="badge rounded-pill mt-1">
                  {{ selectedEmail.is_seen ? 'Read' : 'Unread' }}
                </span>
              </div>
            </div>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline-secondary" @click="toggleReadStatus(selectedEmail)">
                <i :class="selectedEmail.is_seen ? 'bx bx-envelope-open' : 'bx bx-envelope'"></i>
                {{ selectedEmail.is_seen ? 'Mark unread' : 'Mark read' }}
              </button>
              <button class="btn btn-sm btn-outline-danger" @click="deleteEmail(selectedEmail)">
                <i class="bx bx-trash"></i> Delete
              </button>
            </div>
          </div>
          
          <!-- Email Body -->
          <div class="p-4 email-body-content" v-html="selectedEmail.body"></div>
        </div>
        
        <div class="modal-footer border-0">
          <button type="button" class="btn btn-secondary rounded-pill px-4" @click="closeEmailModal">
            Close
          </button>
        </div>
      </b-modal>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';

export default {
  name: 'EmailInbox',
  metaInfo: {
    titleTemplate: '%s | Email Inbox'
  },
  components: {
    MainLayout,
  },
  data() {
    return {
      listData: null,
      accounts: [],
      selectedEmail: null,
      selectedAccount: '',
      searchQuery: '',
      selectedEmails: [],
      filters: {
        is_seen: '',
        account_id: '',
        search: ''
      },
      currentFilter: 'all',
      pagination: {
        currentPage: 1,
        perPage: 20,
        totalRows: 0,
        from: 0,
        to: 0,
        slOffset: 0
      }
    }
  },
  methods: {
    setFilter(filterType) {
      this.currentFilter = filterType;
      this.pagination.currentPage = 1;
      
      if (filterType === 'all') {
        this.filters.is_seen = '';
      } else if (filterType === 'unread') {
        this.filters.is_seen = false;
      } else if (filterType === 'read') {
        this.filters.is_seen = true;
      }
      
      this.getListData();
    },
    
    filterByAccount() {
      this.filters.account_id = this.selectedAccount;
      this.pagination.currentPage = 1;
      this.getListData();
    },
    
    searchEmails() {
      this.filters.search = this.searchQuery;
      this.pagination.currentPage = 1;
      this.getListData();
    },
    
    clearSearch() {
      this.searchQuery = '';
      this.filters.search = '';
      this.pagination.currentPage = 1;
      this.getListData();
    },
    
    refreshEmails() {
      this.getListData();
      this.getAccounts();
    },
    
    searchData() {
      this.getListData();
    },
    
    toggleSelectAll() {
      if (this.selectedEmails.length === this.listData.length) {
        this.selectedEmails = [];
      } else {
        this.selectedEmails = this.listData.map(item => item.id);
      }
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
        
        // Remove empty filters
        Object.keys(params).forEach(key => {
          if (params[key] === '' || params[key] === null || params[key] === undefined) {
            delete params[key];
          }
        });
        
        let res = await jq.get(ref.apiUrl("api/emails"), params);
        this.listData = res.data
        this.paginationData(res)
        this.selectedEmails = [];
      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      } finally {
        ref.wait_me('.wait_me_list_data', 'hide')
      }
    },
    
    async getAccounts() {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.get(ref.apiUrl("api/accounts"));
        this.accounts = res
      } catch (error) {
        console.error('Failed to fetch accounts:', error);
      }
    },
    
    async viewEmail(item) {
      let ref = this;
      let jq = ref.jq();
      
      try {
        let res = await jq.get(ref.apiUrl(`api/emails/${item.id}`));
        this.selectedEmail = res;
        this.$refs.emailDetailsModal.show();
        
        // Refresh list to update read status
        this.getListData();
      } catch (error) {
        this.alert(ref.err_msg(error), 'error');
      }
    },
    
    async toggleReadStatus(item) {
      let ref = this;
      let jq = ref.jq();
      
      try {
        let res = await jq.put(ref.apiUrl(`api/emails/${item.id}/toggle-seen`));
        this.alert(`Email marked as ${res.data.is_seen ? 'read' : 'unread'}`, 'success');
        
        if (this.selectedEmail && this.selectedEmail.id === item.id) {
          this.selectedEmail.is_seen = res.data.is_seen;
        }
        
        this.getListData();
      } catch (error) {
        this.alert(ref.err_msg(error), 'error');
      }
    },
    
    async deleteEmail(item) {
      let ref = this;
      
      const result = await Swal.fire({
        title: 'Delete Confirmation?',
        text: `Are you sure you want to delete "${item.subject.substring(0, 50)}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#aaa',
        confirmButtonText: 'Delete',
        cancelButtonText: 'Cancel'
      });
      
      if (result.isConfirmed) {
        try {
          let jq = ref.jq();
          let res = await jq.delete(ref.apiUrl(`api/emails/${item.id}`));
          ref.alert(res.data.message || 'Email deleted successfully', 'success');
          
          if (this.selectedEmail && this.selectedEmail.id === item.id) {
            this.closeEmailModal();
          }
          
          this.getListData();
        } catch (error) {
          ref.alert(ref.err_msg(error), 'error');
        }
      }
    },
    
    getStatusBadgeClass(isSeen) {
      return isSeen 
        ? 'bg-secondary bg-opacity-10' 
        : 'bg-primary bg-opacity-10';
    },
    
    formatDate(dateString, full = false) {
      if (!dateString) return '';
      
      const date = new Date(dateString);
      if (full) {
        return date.toLocaleString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      }
      
      const now = new Date();
      const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) {
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      } else if (diffDays === 1) {
        return 'Yesterday';
      } else if (diffDays < 7) {
        return date.toLocaleDateString('en-US', { weekday: 'short' });
      } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      }
    },
    
    truncateText(text, length) {
      if (!text) return '';
      if (text.length <= length) return text;
      return text.substring(0, length) + '...';
    },
    
    getTextPreview(html) {
      if (!html) return '';
      const div = document.createElement('div');
      div.innerHTML = html;
      const text = div.textContent || div.innerText || '';
      return this.truncateText(text, 80);
    },
    
    closeEmailModal() {
      this.$refs.emailDetailsModal.hide();
      this.selectedEmail = null;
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
    this.getAccounts();
  }
}
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}

.table-active {
  background-color: #f0f7ff !important;
}

.email-body-content {
  line-height: 1.6;
  font-size: 14px;
  max-height: 500px;
  overflow-y: auto;
}

.email-body-content img {
  max-width: 100%;
  height: auto;
}

.btn-link:hover {
  background-color: rgba(0,0,0,0.05);
  border-radius: 50%;
}

/* Gmail-style hover effects */
.table tbody tr:hover {
  box-shadow: inset 0 1px 0 #e9ecef, inset 0 -1px 0 #e9ecef;
}

/* Custom scrollbar */
.email-body-content::-webkit-scrollbar {
  width: 6px;
}

.email-body-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.email-body-content::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}

.email-body-content::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .table {
    font-size: 12px;
  }
  
  .btn-sm {
    padding: 0.25rem 0.5rem;
    font-size: 0.75rem;
  }
}
</style>