<template>
  <section class="">
    <div class="container mt-5">
      <div class="card" v-if="formData">
        <div class="card-header text-center">
          <h4>{{ formData.title }}</h4>
          <h6 v-if="formData && formData.assigned_employee && formData.assigned_employee.name">Name : {{ formData.assigned_employee.name }}</h6>
          <h6 v-if="formData && formData.assigned_employee && formData.assigned_employee.designation">Designation : {{ formData.assigned_employee.designation }}</h6>
        </div>
        <div class="card-body">
          <p v-if="formData.description" class="text-center">{{ formData.description }}</p>
          <!-- ✅ ALREADY SUBMITTED MESSAGE -->
          <div v-if="alreadySubmitted" class="alert alert-info text-center">
            <h5 class="mb-2">
              <i class="fa fa-check-circle text-success"></i>
              Assessment Already Submitted
            </h5>
            <p class="mb-0">
              Thank you for your time. Your assessment response has already been recorded.
            </p>
          </div>

          <form @submit.prevent="submitAnswer" v-if="!submitted && !alreadySubmitted">
            <div v-if="formData.requires_name_email" class="row mb-4">
              <div class="col-md-6">
                <label>Your Name <span class="text-danger">*</span></label>
                <input type="text" class="form-control" v-model="respondentData.name" required>
              </div>
              <div class="col-md-6">
                <label>Your Email <span class="text-danger">*</span></label>
                <input type="email" class="form-control" v-model="respondentData.email" required>
              </div>
            </div>

            <div v-for="(question, index) in formData.questions" :key="index" class="mb-4">
              <label class="font-weight-bold">
                {{ index + 1 }}. {{ question.question_text }}
                <span class="text-danger" v-if="question.is_required">*</span>
              </label>
              <div v-if="question.question_type === 'short_answer'" class="mt-2">
                <textarea class="form-control" v-model="answers[question.id].answer_text" 
                :required="question.is_required" rows="3"></textarea>
              </div>
              <div v-else class="mt-2">
                <select class="form-control" v-model="answers[question.id].weighted_value" 
                  :required="question.is_required">
                  <option value="">Select value (1-5)</option>
                  <option :value="1">1</option>
                  <option :value="2">2</option>
                  <option :value="3">3</option>
                  <option :value="4">4</option>
                  <option :value="5">5</option>
                </select>
              </div>
            </div>
            <div class="text-center mt-4">
              <button type="submit" class="btn btn-primary btn-lg" :disabled="submitting">
                <span v-if="submitting">Submitting...</span>
                <span v-else>Submit Assessment</span>
              </button>
            </div>
          </form>

          <div v-if="submitted && !alreadySubmitted" class="text-center">
            <div class="alert alert-success">
              <h4>Thank You!</h4>
              <p>Your assessment has been submitted successfully.</p>
            </div>
          </div>
        </div>
      </div>
      <!-- <div v-else class="text-center mt-5">
        <div class="alert alert-danger">
          <h4>Assessment Form Not Found</h4>
          <p>The assessment form you're looking for doesn't exist or is inactive.</p>
        </div>
      </div> -->
    </div>
  </section>
</template>

<script>
import Swal from 'sweetalert2'

export default {
  name: 'AssessmentPublicSubmit',
  data() {
    return {
      formData: null,
      answers: {},
      respondentData: {
        name: '',
        email: ''
      },
      submitting: false,
      submitted: false,
      alreadySubmitted: false
    }
  },
  created() {
    this.setup_urls();
    this.loadFormData();
  },
  methods: {
    loadFormData: async function() {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_public_form"), { 
          token: this.$route.params.token 
        });
        this.formData = res.data.form;
          // 👇 CHECK STATUS
        if (res.data.item_status === 'completed') {
          this.alreadySubmitted = true;
          this.submitted = true;
          return;
        }
        this.formData.questions.forEach(q => {
          q.is_required = String(q.is_required).trim().toLowerCase() === 'true';
        });
        // Initialize answers object
        this.formData.questions.forEach(q => {
          this.$set(this.answers, q.id, {
            question_id: q.id,
            answer_text: '',
            weighted_value: null
          });
        });
      } catch (error) {
        // Form not found or inactive
        this.formData = null;
      }
    },
    submitAnswer: async function() {
      let ref = this;
      let jq = ref.jq();
      this.submitting = true;

      try {
        const answerArray = Object.values(this.answers).map(ans => ({
          question_id: ans.question_id,
          answer_text: ans.answer_text,
          weighted_value: ans.weighted_value
        }));

        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/submit_assessment_answer'), {
          token: this.$route.params.token,
          answers: answerArray,
          respondent_name: this.respondentData.name,
          respondent_email: this.respondentData.email
        });

        this.submitted = true;
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 3000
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

