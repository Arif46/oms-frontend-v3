<template>
  <section class="assessment-view">
    <main-layout>

      <!-- Breadcrumb -->
      <nav class="breadcrumb-wrapper mb-3">
        <div class="d-flex align-items-center">
          <router-link to="/hr/assessment/forms" class="btn btn-sm btn-outline-dark me-2">
            <i class="bx bx-arrow-back"></i>
          </router-link>
          <ol class="breadcrumb mb-0">
            <li class="breadcrumb-item">
              <router-link to="/hr/assessment" class="text-dark">Assessment</router-link>
            </li>
            <li class="breadcrumb-item">
              <router-link to="/hr/assessment/forms" class="text-dark">Forms</router-link>
            </li>
            <li class="breadcrumb-item active fw-semibold">
              {{ formData ? formData.title : 'View Form' }}
            </li>
          </ol>
        </div>
      </nav>

      <!-- Main Card -->
      <div class="card border-0 shadow-sm bg-white" v-if="formData">

        <!-- Header -->
        <div class="card-header bg-white border-bottom px-4 pt-3">
          <h4 class="fw-bold mb-2">{{ formData.title }}</h4>

          <div class="d-flex gap-3 mb-3">
            <!-- <span v-if="formData.assessment_period" class="badge bg-black">
              <i class="bx bx-calendar me-1"></i>
              {{ dDate(formData.assessment_period) }}
            </span> -->
            <span class="small text-dark">
              <i class="bx bx-list-check me-1"></i>
              {{ formData.questions.length }} Questions
            </span>
          </div>

          <div v-if="formData.description" class="description-box p-3">
            <h6 class="small fw-semibold mb-1">DESCRIPTION</h6>
            <p class="mb-0 small">{{ formData.description }}</p>
          </div>
        </div>

        <!-- Body -->
        <div class="card-body px-4 pb-4">

          <div
            v-for="(question, index) in formData.questions"
            :key="question.id"
            class="question-item mb-3 p-3"
          >
            <!-- Question -->
            <div class="d-flex mb-2">
              <span class="question-index me-3">{{ index + 1 }}</span>
              <div>
                <h6 class="fw-semibold mb-1">{{ question.question_text }}</h6>
                <span class="badge bg-secondary">
                  {{ question.question_type === 'short_answer' ? 'TEXT ANSWER' : 'RATING (1–5)' }}
                </span>
              </div>
            </div>

            <!-- Short Answer -->
            <div v-if="question.question_type === 'short_answer'" class="bg-light p-3 border">
              <p class="mb-0 small">
                {{ question.answer_text || '' }}
              </p>
            </div>

            <!-- Rating (Horizontal) -->
            <div v-else class="rating-preview bg-light p-3 border">

              <div class="rating-horizontal d-flex gap-2">
                <label
                  v-for="n in 5"
                  :key="n"
                  class="rating-item d-flex align-items-center px-3 py-2 border rounded"
                  :class="{ active: question.weight_value === n }"
                >
                  <input
                    type="radio"
                    class="me-2"
                    disabled
                    :checked="question.weight_value === n"
                  />
                  <span class="fw-bold me-1">{{ n }}</span>
                  <small>{{ getRatingText(n) }}</small>
                </label>
              </div>

              <div v-if="question.comment" class="mt-3">
                <small class="fw-semibold d-block mb-1">COMMENT</small>
                <p class="mb-0 small">{{ question.comment }}</p>
              </div>

            </div>
          </div>

        </div>
      </div>

      <!-- Loading -->
      <div v-else class="card p-5 text-center">
        <div class="spinner-border text-black"></div>
        <p class="mt-2">Loading assessment form details...</p>
      </div>

    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';

export default {
  name: 'AssessmentFormView',
  components: { MainLayout },

  data() {
    return {
      formData: null
    };
  },

  created() {
    this.setup_urls();
    this.loadFormData();
  },

  methods: {
    async loadFormData() {
      let jq = this.jq();
      try {
        this.wait_me('.card');
        let res = await jq.get(
          this.apiUrl('api/v1/client/ajax/assessment_form_by_id'),
          { id: this.$route.params.id }
        );
        this.formData = res.data.form;
      } catch (e) {
        this.alert(this.err_msg(e), 'error');
        this.$router.push({ name: 'AssessmentFormList' });
      } finally {
        this.wait_me('.card', 'hide');
      }
    },

    getRatingText(n) {
      return {
        1: 'Poor',
        2: 'Fair',
        3: 'Good',
        4: 'Very Good',
        5: 'Excellent'
      }[n];
    }
  }
};
</script>

<style scoped>
.assessment-view {
  background: #ffffff;
}

/* Question */
.question-item {
  border: 1px solid #e0e0e0;
  border-radius: 6px;
}

.question-index {
  width: 28px;
  height: 28px;
  background: #000000;
  color: #ffffff;
  border-radius: 50%;
  text-align: center;
  font-size: 13px;
  line-height: 28px;
}

/* Description */
.description-box {
  background: #f5f5f5;
  border-left: 3px solid #000000;
}

/* Rating */
.rating-horizontal {
  flex-wrap: wrap;
}

.rating-item {
  background: #ffffff;
  cursor: default;
  min-width: 110px;
}

.rating-item input[type="radio"] {
  accent-color: #000000;
}

.rating-item.active {
  background: #000000;
  color: #ffffff;
  border-color: #000000;
}

.rating-item.active small {
  color: #ffffff;
}
</style>
