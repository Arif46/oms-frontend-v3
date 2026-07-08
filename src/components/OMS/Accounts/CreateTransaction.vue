<template>
    <section class="create-transaction-page" id="emp-transction-form">
      <div class="transaction-form-container">
        <!-- Hidden ID field -->
        <input type="hidden" v-model="transaction.id">
  
        <!-- Date and Debit Head Row -->
        <div class="row g-4 mb-4">
          <div class="col-md-6">
            <label for="inputDate" class="form-label text-muted small fw-semibold mb-1">
              <i class="bx bx-calendar me-1"></i>Date <span class="text-danger">*</span>
            </label>
            <flat-pickr 
              class="form-control form-control-sm rounded-3 border-0 shadow-sm date-picker" 
              id="inputDate"
              v-model="transaction.date_date"
              :config="flatPickrConfigs.attendance_date" 
              placeholder="Select date"
            />
          </div>
  
          <div class="col-md-6">
            <label class="form-label text-muted small fw-semibold mb-1">
              <i class="bx bx-log-out me-1"></i>Debit Head <span class="text-danger">*</span>
            </label>
            <div class="treeselect-wrapper">
              <treeselect 
                v-model="transaction.expense_head_id" 
                :options="accountHeadType"
                placeholder="Select debit head..."
                class="treeselect-custom"
                :clearable="true"
              />
            </div>
          </div>
        </div>
  
        <!-- Description and Credit Head Row -->
        <div class="row g-4 mb-4">
          <div class="col-md-6">
            <label for="inputAddress" class="form-label text-muted small fw-semibold mb-1">
              <i class="bx bx-detail me-1"></i>Description <span class="text-danger">*</span>
            </label>
            <textarea 
              class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
              id="inputAddress"
              v-model="transaction.description" 
              placeholder="Enter transaction description..."
              rows="3"
            ></textarea>
          </div>
  
          <div class="col-md-6">
            <label class="form-label text-muted small fw-semibold mb-1">
              <i class="bx bx-log-in me-1"></i>Credit Head <span class="text-danger">*</span>
            </label>
            <div class="treeselect-wrapper">
              <treeselect 
                v-model="transaction.payment_from" 
                :options="accountHeadType1"
                placeholder="Select credit head..."
                class="treeselect-custom"
                :clearable="true"
              />
            </div>
          </div>
        </div>
  
        <!-- Attachment and Amount Row -->
        <div class="row g-4 mb-4">
          <div class="col-md-6">
            <label class="form-label text-muted small fw-semibold mb-1">
              <i class="bx bx-file me-1"></i>Attachment
            </label>
            <div class="file-input-wrapper">
              <input 
                type="file" 
                class="form-control form-control-sm rounded-3 border-0 shadow-sm file-input" 
                accept="image/*, application/pdf, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel, application/msword"  
                @change="leave_app_attachment"
              />
              <div class="file-input-icon" v-if="transaction.attachment">
                <i class="bx bx-check-circle text-success"></i>
              </div>
            </div>
            <small class="text-muted mt-1 d-block">
              <i class="bx bx-info-circle me-1"></i>
              Allowed: Images, PDF, Excel, Word
            </small>
          </div>
  
          <div class="col-md-6">
            <label for="inputAmount" class="form-label text-muted small fw-semibold mb-1">
              <i class="bx bx-dollar me-1"></i>Amount <span class="text-danger">*</span>
            </label>
            <div class="input-group">
              <span class="input-group-text bg-light border-0 rounded-3 me-2">৳</span>
              <input 
                type="number" 
                id="inputAmount"
                class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                v-model="transaction.amount" 
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
          </div>
        </div>
  
        <!-- Attachment Preview -->
        <div class="row mb-4" v-if="transaction.attachment">
          <div class="col-12">
            <div class="attachment-preview bg-light p-3 rounded-3">
              <div class="d-flex align-items-center">
                <div class="file-icon me-3">
                  <i :class="getFileIcon(transaction.attachment)"></i>
                </div>
                <div class="file-info flex-grow-1">
                  <span class="fw-medium">{{ transaction.attachment.name }}</span>
                  <span class="text-muted small d-block">{{ formatFileSize(transaction.attachment.size) }}</span>
                </div>
                <button class="btn btn-sm btn-icon btn-light rounded-circle" @click="removeAttachment" type="button">
                  <i class="bx bx-x"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
  
        <!-- Submit Button -->
        <div class="row">
          <div class="col-12">
            <button 
              type="button" 
              class="btn btn-primary px-5 py-2 rounded-3 shadow-sm float-end"
              @click="saveNewBank()"
            >
              <i class="bx bx-save me-2"></i>
              {{ btnName }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  <script>
  import Swal from 'sweetalert2';
  import Treeselect from '@riophae/vue-treeselect';
  import flatPickr from 'vue-flatpickr-component';
  import 'flatpickr/dist/flatpickr.css';
  
  export default {
    props: ['accountHead', 'paymentHead', 'bankItem'],
    components: { Treeselect, flatPickr },
    data() {
      return {
        transaction: {
          id: null,
          expense_head_id: null,
          description: null,
          date_date: null,
          amount: null,
          attachment: null,
          payment_from: null
        },
        form_data: new FormData(),
        btnName: 'Save',
        flatPickrConfigs: {
          attendance_date: {
            maxDate: 'today',
            dateFormat: "Y-m-d",
            altFormat: "F j, Y",
            altInput: true,
          }
        },
      }
    },
    computed: {
      accountHeadType: function () {
        if (this.accountHead && this.accountHead.length) {
          return this.accountHead.map(item => {
            return {
              id: item.id,
              label: item.ac_head_title,
            }
          })
        } else {
          return []
        }
      },
      accountHeadType1: function () {
        if (this.accountHead && this.accountHead.length) {
          return this.accountHead.map(item => {
            return {
              id: item.id,
              label: item.ac_head_title,
            }
          })
        } else {
          return []
        }
      },
    },
    methods: {
      getFileIcon(file) {
        if (!file) return 'bx bx-file';
        const type = file.type;
        if (type.includes('image')) return 'bx bx-image text-info';
        if (type.includes('pdf')) return 'bx bxs-file-pdf text-danger';
        if (type.includes('spreadsheet') || type.includes('excel')) return 'bx bxs-spreadsheet text-success';
        if (type.includes('msword')) return 'bx bxs-file-doc text-primary';
        return 'bx bx-file text-secondary';
      },
      
      formatFileSize(bytes) {
        if (!bytes) return '';
        const units = ['B', 'KB', 'MB', 'GB'];
        let size = bytes;
        let unitIndex = 0;
        while (size >= 1024 && unitIndex < units.length - 1) {
          size /= 1024;
          unitIndex++;
        }
        return `${size.toFixed(1)} ${units[unitIndex]}`;
      },
      
      removeAttachment() {
        this.transaction.attachment = null;
        // Reset file input
        const fileInput = document.querySelector('.file-input');
        if (fileInput) fileInput.value = '';
      },
      
      leave_app_attachment: function(ev) {
        this.transaction.attachment = ev.target.files[0];
      },
      
      saveNewBank: async function() {
        let ref = this;
        let jq = ref.jq();

        ref.wait_me("#emp-transction-form");
  
        try {
          const form_data = new FormData();
          form_data.append('expense_head_id', ref.transaction.expense_head_id);
          form_data.append('description', ref.transaction.description);
          form_data.append('date_date', ref.transaction.date_date);
          form_data.append('amount', ref.transaction.amount);
          form_data.append('id', ref.transaction.id);
          form_data.append('attachment', ref.transaction.attachment);
          form_data.append('payment_from', ref.transaction.payment_from);
          
          let res = await jq.ajax({
            url: ref.apiUrl('api/v1/client/ajax/store_new_transactioin'),
            type: 'POST',
            data: form_data,
            contentType: false,
            processData: false
          });
          
          Swal.fire({
            icon: 'success',
            title: res.msg,
            showConfirmButton: false,
            timer: 1500
          });
          
          this.$emit('getBankInfos');
        } catch (err) {
          ref.alert(ref.err_msg(err), "error");
        } finally{
          ref.wait_me("#emp-transction-form", 'hide');
        }
      },
    },
    created: function() {
      this.setup_urls();
      
      if (this.bankItem) {
        this.transaction.id = this.bankItem.id;
        this.transaction.expense_head_id = this.bankItem.debit_head_id;
        this.transaction.description = this.bankItem.description;
        this.transaction.date_date = this.bankItem.date;
        this.transaction.amount = this.bankItem.amount;
        this.transaction.payment_from = this.bankItem.credit_head_id;
        this.btnName = 'Update';
      }
    },
  }
  </script>
  
  <style scoped>
  .create-transaction-page {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: #ffffff;
    border-radius: 12px;
  }
  
  .transaction-form-container {
    padding: 0.5rem;
  }
  
  /* Form Label Styling */
  .form-label {
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    margin-bottom: 0.5rem;
    color: #495057;
  }
  
  .form-label i {
    font-size: 0.9rem;
    color: #667eea;
  }
  
  /* Form Control Styling */
  .form-control-sm {
    background-color: #f8f9fa !important;
    border: none !important;
    min-height: 40px !important;
    font-size: 0.875rem !important;
    color: #212529 !important;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
    border-radius: 8px !important;
    transition: all 0.2s ease;
    padding: 0.5rem 0.75rem !important;
    width: 100%;
  }
  
  .form-control-sm:hover {
    background-color: #f1f3f5 !important;
  }
  
  .form-control-sm:focus {
    background-color: #ffffff !important;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
    outline: none;
  }
  
  textarea.form-control-sm {
    min-height: 80px !important;
    resize: vertical;
  }
  
  /* Input Group */
  .input-group {
    display: flex;
    align-items: center;
  }
  
  .input-group-text {
    background-color: #f8f9fa;
    border: none;
    color: #667eea;
    font-weight: 600;
    padding: 0.5rem 1rem;
    border-radius: 8px !important;
    height: 40px;
    display: flex;
    align-items: center;
  }
  
  .input-group .form-control-sm {
    flex: 1;
  }
  
  /* Date picker styling */
  .date-picker {
    background-color: #f8f9fa !important;
    border: none !important;
    height: 40px !important;
    font-size: 0.875rem !important;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
    border-radius: 8px !important;
    width: 100%;
  }
  
  .date-picker:hover {
    background-color: #f1f3f5 !important;
  }
  
  .date-picker:focus {
    background-color: #ffffff !important;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
  }
  
  /* Treeselect wrapper */
  .treeselect-wrapper {
    width: 100%;
  }
  
  :deep(.treeselect-custom .vue-treeselect__control) {
    border: none !important;
    background-color: #f8f9fa !important;
    border-radius: 8px !important;
    min-height: 40px !important;
    height: 40px !important;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
    transition: all 0.2s ease;
  }
  
  :deep(.treeselect-custom .vue-treeselect__control:hover) {
    background-color: #f1f3f5 !important;
  }
  
  :deep(.treeselect-custom.vue-treeselect--focused .vue-treeselect__control) {
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
    background-color: #ffffff !important;
  }
  
  :deep(.treeselect-custom .vue-treeselect__placeholder) {
    color: #adb5bd !important;
    font-size: 0.875rem !important;
    line-height: 40px !important;
  }
  
  /* :deep(.treeselect-custom .vue-treeselect__single-value) {
    font-size: 0.875rem !important;
    line-height: 40px !important;
    color: #212529 !important;
  } */

  :deep(.treeselect-custom .vue-treeselect__single-value) {
      font-size: 0.875rem !important;
      line-height: normal !important; /* change from 40px */
      min-height: 40px !important;
      color: #212529 !important;
      display: flex;
      align-items: center; /* vertically center the text */
  }
  
  :deep(.treeselect-custom .vue-treeselect__arrow) {
    color: #adb5bd !important;
  }
  
  /* File Input Styling */
  .file-input-wrapper {
    position: relative;
  }
  
  .file-input {
    padding: 0.5rem 0.75rem !important;
    cursor: pointer;
  }
  
  .file-input::file-selector-button {
    padding: 0.3rem 1rem;
    margin-right: 1rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    border-radius: 6px;
    color: white;
    font-size: 0.8rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .file-input::file-selector-button:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
  }
  
  .file-input-icon {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
  }
  
  /* Attachment Preview */
  .attachment-preview {
    background-color: #f8f9fa;
    border: 1px solid #e9ecef;
    border-radius: 8px;
    padding: 0.75rem;
  }
  
  .file-icon {
    width: 40px;
    height: 40px;
    background: white;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  }
  
  .file-info {
    font-size: 0.9rem;
  }
  
  /* Button Styles */
  .btn {
    font-weight: 500;
    transition: all 0.2s ease;
    font-size: 0.875rem;
    border-radius: 8px !important;
  }
  
  .btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    color: white;
    padding: 0.6rem 1.5rem;
  }
  
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3) !important;
  }
  
  .btn-icon {
    width: 32px;
    height: 32px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: white;
    border: none;
    color: #6c757d;
    border-radius: 8px !important;
  }
  
  .btn-icon:hover {
    background: #f8f9fa;
    color: #dc3545;
  }
  
  .float-end {
    float: right;
  }
  
  /* Responsive */
  @media (max-width: 768px) {
    .row {
      margin: 0 -0.5rem;
    }
    
    .col-md-6 {
      padding: 0 0.5rem;
    }
    
    .btn-primary {
      width: 100%;
    }
  }
  
  /* Animation */
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .transaction-form-container {
    animation: fadeIn 0.3s ease-out;
  }
  </style>