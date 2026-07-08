<template>
  <section class="">
    <main-layout>
      <div class="breadcrumb-wrapper mb-2">
          <span class="text-secondary text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-secondary text-bold-600">Assessment<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-primary"><router-link to="/hr/assessment/forms">Assessment Forms</router-link><i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">{{ isEdit ? 'Edit' : 'Create' }} Assessment Form</span>
      </div>

      <div class="card">
        <div class="card-body">
          <form @submit.prevent="submitForm">
            <div class="row">
              <div class="col-md-12 mb-3">
                <label>Form Title <span class="text-danger">*</span></label>
                <input type="text" class="form-control" v-model="formData.title" required>
              </div>
              <!-- <div class="col-md-12 mb-3">
                <label>Department</label>
                <treeselect
                  v-model="formData.department_id"
                  :options="departmentOptions"
                  placeholder="Select department (optional)"
                  :clearable="true"
                />
              </div> -->
              <div class="col-md-12 mb-3">
                  <label class="mb-0 form-label" for="">
                      Assessment Period
                      <small class="text-danger">*</small>
                  </label>
                  <flat-pickr
                      id="edit_end_date"
                      v-model="formData.assessment_period"
                      :config="flatpickr_init"
                      class="form-control"
                      placeholder="Date of Application"
                  />
              </div>
              <div class="col-md-12 mb-3">
                <label>Description</label>
                <textarea class="form-control" v-model="formData.description" rows="3"></textarea>
              </div>
              <!-- <div class="col-md-12 mb-3">
                <b-form-checkbox v-model="formData.requires_name_email">
                  Require name and email for public submissions
                </b-form-checkbox>
              </div> -->
            </div>

            <div class="row mt-4">
              <div class="col-md-12">
                <h5>Questions</h5>
                <div v-for="(question, index) in formData.questions" :key="index" class="card mb-3">
                  <div class="card-body">
                    <div class="row">
                      <div class="col-md-10">
                        <label>Question {{ index + 1 }} <span class="text-danger">*</span></label>
                        <input type="text" class="form-control mb-2" v-model="question.question_text" 
                          :placeholder="'Enter question ' + (index + 1)" required>
                      </div>
                      <div class="col-md-2">
                        <label>Type <span class="text-danger">*</span></label>
                        <select class="form-control" v-model="question.question_type" required>
                          <option value="short_answer">Short Answer</option>
                          <option value="weighted_value">Weighted Value (1-5)</option>
                        </select>
                      </div>
                    </div>
                    <div class="row mt-2">
                      <div class="col-md-12">
                        <b-form-checkbox v-model="question.is_required">
                          Required
                        </b-form-checkbox>
                      </div>
                    </div>
                    <div class="row mt-2">
                      <div class="col-md-12 text-right">
                        <button type="button" class="btn btn-danger btn-sm" @click="removeQuestion(index)" 
                          v-if="formData.questions.length > 1">
                          <i class="fa fa-trash"></i> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <button type="button" class="btn btn-primary btn-sm" @click="addQuestion">
                  <i class="fa fa-plus"></i> Add More Question
                </button>
              </div>
            </div>

            <div class="row mt-4">
              <div class="col-md-12 text-right">
                <router-link to="/hr/assessment/forms" class="btn btn-secondary mr-2">Cancel</router-link>
                <button type="submit" class="btn btn-primary" :disabled="submitting">
                  <span v-if="submitting">Saving...</span>
                  <span v-else>{{ isEdit ? 'Update' : 'Create' }} Form</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect'
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import Swal from 'sweetalert2'

export default {
  name: 'AssessmentFormCreate',
  components: {
    MainLayout,
    Treeselect
  },
  data() {
    return {
      isEdit: false,
      formId: null,
      submitting: false,
      formData: {
        title: '',
        // department_id: null,
        assessment_period: '',
        description: '',
        // requires_name_email: false,
        questions: [
          {
            question_text: '',
            question_type: 'short_answer',
            is_required: true
          }
        ]
      },
      departmentOptions: [],
      flatpickr_init:{
          dateFormat: 'd M Y',
      }
    }
  },
  created() {
    this.setup_urls();
    if (this.$route.params.id) {
      this.isEdit = true;
      this.formId = this.$route.params.id;
      this.loadFormData();
    }
    this.loadDepartments();
  },
  methods: {
    loadDepartments: async function() {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_form_dropdown"));
        this.departmentOptions = res.data.departments.map(dept => ({
          id: dept.id,
          label: dept.label
        }));
      } catch (error) {
        // Silent fail
      }
    },
    loadFormData: async function() {
      let ref = this;
      let jq = ref.jq();

      try {
        ref.wait_me('.card');
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_form_by_id"), { id: this.formId });
        const form = res.data.form;
        this.formData = {
          title: form.title,
          // department_id: form.department_id,
          assessment_period: form.assessment_period,
          description: form.description || '',
          // requires_name_email: form.requires_name_email || false,
          questions: form.questions && form.questions.length > 0 
            ? form.questions.map(q => ({
                question_text: q.question_text,
                question_type: q.question_type,
                is_required: q.is_required
              }))
            : [{ question_text: '', question_type: 'short_answer', is_required: true }]
        };
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
        this.$router.push({ name: 'AssessmentFormList' });
      } finally {
        ref.wait_me('.card', 'hide');
      }
    },
    addQuestion() {
      this.formData.questions.push({
        question_text: '',
        question_type: 'short_answer',
        is_required: true
      });
    },
    removeQuestion(index) {
      this.formData.questions.splice(index, 1);
    },
    submitForm: async function() {
      if (this.formData.questions.length === 0) {
        this.alert('Please add at least one question', 'warning');
        return;
      }

      let ref = this;
      let jq = ref.jq();
      this.submitting = true;

      try {
        const url = this.isEdit 
          ? ref.apiUrl('api/v1/client/ajax/update_assessment_form')
          : ref.apiUrl('api/v1/client/ajax/store_assessment_form');
        
        const data = {
          ...this.formData,
          id: this.isEdit ? this.formId : null
        };

        let res = await jq.post(url, data);
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        }).then(() => {
          this.$router.push({ name: 'AssessmentFormList' });
        });
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      } finally {
        this.submitting = false;
      }
    }
  }
}
</script>

