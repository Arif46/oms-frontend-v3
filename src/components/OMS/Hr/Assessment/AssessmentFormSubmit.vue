<template>
  <section class="">
    <main-layout>
      <div class="card" v-if="formData">
        <div class="card-header">
          <h5>{{ formData.title }}</h5>
        </div>
        <div class="card-body">
          <p v-if="formData.description">{{ formData.description }}</p>
          <form @submit.prevent="submitAnswer">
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
                  <option value="">Select value</option>
                  <option :value="1">1</option>
                  <option :value="2">2</option>
                  <option :value="3">3</option>
                  <option :value="4">4</option>
                  <option :value="5">5</option>
                </select>
              </div>
            </div>
            <div class="text-right mt-4">
              <button type="submit" class="btn btn-primary" :disabled="submitting">
                <span v-if="submitting">Submitting...</span>
                <span v-else>Submit Assessment</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Swal from 'sweetalert2'

export default {
  name: 'AssessmentFormSubmit',
  components: {
    MainLayout
  },
  data() {
    return {
      formData: null,
      answers: {},
      submitting: false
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
        ref.wait_me('.card');
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_form_by_id"), { id: this.$route.params.id });
        this.formData = res.data.form;
        // Initialize answers object
        this.formData.questions.forEach(q => {
          this.$set(this.answers, q.id, {
            question_id: q.id,
            answer_text: '',
            weighted_value: null
          });
        });
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
        this.$router.push({ name: 'Dashboard' });
      } finally {
        ref.wait_me('.card', 'hide');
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
          form_id: this.$route.params.id,
          answers: answerArray
        });

        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 2000
        }).then(() => {
          this.$router.push({ name: 'Dashboard' });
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

