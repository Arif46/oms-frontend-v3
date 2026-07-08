<template>
  <section class="wait_me_list">
    <main-layout>
      <div class="breadcrumb-wrapper mb-3">
        <span class="text-secondary text-bold-600"
          >HR <i class="bx bx-chevron-right"></i
        ></span>
        <span class="text-secondary"
          >Employees <i class="bx bx-chevron-right"></i
        ></span>
        <span class="text-primary">
          <router-link to="/hr/emp/list">Employee List</router-link>
          <i class="bx bx-chevron-right"></i>
        </span>
        <span class="text-dark"
          >Employee Details of
          <strong
            >{{ cn(emp, "first_name", "Loading...") }}
            {{ cn(emp, "last_name", "") }}</strong
          ></span
        >
      </div>
      <div class="col-sm-12 mt-3" style="margin-bottom: 15px;padding-left: 0px;">
        <button @click="downloadAppointmentLetter(emp)" class="btn btn-primary btn-sm" style="margin-right: 15px; ">Appointment Letter</button>
        <button class="btn btn-success btn-sm" style="margin-right: 15px;" @click="showEmployeeSalaryStatementModalToggle(emp)">Salary Statement</button>
        <button class="btn btn-info btn-sm" style="margin-right: 15px;" @click="downloadSalaryCertificate(emp)">Salary Certificate</button>
        <button class="btn btn-danger btn-sm" style="margin-right: 15px;" @click="downloadNocLetterContent(emp)">NOC</button>
        <!-- deadline within 3 days from today -->
        <button class="btn btn-warning btn-sm" style="margin-right: 15px;" @click="downloadExperienceLetter(emp)">Experience Letter</button>
      </div>
      <div class="row g-4">
        <!--Start Personal Information -->
        <div class="col-xl-4 col-lg-6 col-md-6">
          <div class="card mb-4">
            <div class="card-body">
              <h4 class="text-center">Personal Information</h4>
              <div class="card-action-element btn-pinned">
                <i
                  class="bx bx-edit hand text-primary-link"
                  @click="personalInfoModalToggle()"
                ></i>
              </div>
              <div class="mx-auto mb-3 text-center">
                <div class="profile_pic">
                  <img :src="emp.avatar_url" alt="Avatar Image" class="" />
                  <!-- <img :src="emp.avatar_url" alt="Avatar Image" class="rounded-circle w-px-100 "> -->
                  <i class="fa fa-camera" @click="toggleUploadButton"></i>
                </div>

                <crop-image-upload
                  field="avatar"
                  @crop-success="cropSuccess"
                  @crop-upload-success="cropUploadSuccess"
                  @crop-upload-fail="cropUploadFail"
                  v-model="showUploadComponent"
                  :width="200"
                  :height="200"
                  :url="photoUploadUrl"
                  :headers="headers"
                  langType="en"
                  img-format="png"
                >
                </crop-image-upload>
              </div>
              <small class="text-muted text-uppercase">About</small>
              <ul class="list-unstyled mb-4 mt-3 font-size-12">
                <li
                  class="d-flex align-items-center mb-3 text-success"
                  v-if="emp.last_name"
                >
                  <i class="bx bx-user"></i>
                  <span class="fw-semibold mx-2">Full Name:</span>
                  <span v-html="`${emp.first_name} ${emp.last_name}`"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="emp.email">
                  <i class="bx bx-envelope"></i>
                  <span class="fw-semibold mx-2">Email:</span>
                  <span v-html="emp.email"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="emp.dob">
                  <i class="bx bx-calendar"></i>
                  <span class="fw-semibold mx-2">Date Of Birth:</span>
                  <span v-html="dDate(emp.dob)"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="emp.gender">
                  <i class="fa fa-genderless" aria-hidden="true"></i>
                  <span class="fw-semibold mx-2">Gender:</span>
                  <span v-html="emp.gender"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="emp.religion">
                  <i class="bx bx-moon"></i>
                  <span class="fw-semibold mx-2">Religion:</span>
                  <span v-html="emp.religion"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="emp.nid">
                  <i class="bx bxs-id-card"></i>
                  <span class="fw-semibold mx-2">NID Number:</span>
                  <span v-html="emp.nid"></span>
                </li>

                <li class="d-flex align-items-center mb-3" v-if="emp.tin">
                  <i class="bx bxs-card"></i>
                  <span class="fw-semibold mx-2">TIN:</span>
                  <span v-html="emp.tin"></span>
                </li>

                <li
                  class="d-flex align-items-center mb-3"
                  v-if="emp.nationality"
                >
                  <i class="bx bx-flag"></i>
                  <span class="fw-semibold mx-2">Nationality: </span>
                  <img
                    :src="emp.nationality.flag_url"
                    width="35"
                    height="35"
                    class="rounded-circle"
                  />
                  <span class="ms-2" v-html="emp.nationality.name"></span>
                </li>
                <!-- <li class="d-flex align-items-center mb-3">
                                    <i class="bx bx-detail"></i>
                                    <span class="fw-semibold mx-2">Languages:</span> <span>English</span>
                                </li> -->
              </ul>

              <small class="text-muted text-uppercase">Contacts</small>
              <ul class="list-unstyled mb-4 mt-3 font-size-12">
                <li
                  class="d-flex align-items-center mb-3"
                  v-if="emp.parsed_primary_phone"
                >
                  <i class="bx bx-phone"></i>
                  <span class="fw-semibold mx-2">Primary Phone: </span>
                  <span>
                    {{ emp.parsed_primary_phone }}
                  </span>
                </li>

                <li
                  class="d-flex align-items-center mb-3"
                  v-if="emp.parsed_secondary_phone"
                >
                  <i class="bx bx-phone"></i>
                  <span class="fw-semibold mx-2">Secondary Phone: </span>
                  <span>
                    {{ emp.parsed_secondary_phone }}
                  </span>
                </li>
              </ul>

              <small
                class="text-muted text-uppercase"
                v-if="emp.present_address"
                >Present Address</small
              >
              <ul class="list-unstyled mb-4 mt-2" v-if="emp.present_address">
                <li class="d-flex align-items-center mb-3 font-size-12 " >
                  <i class="fa-solid fa-location-dot mr-2 text-danger"></i>
                  <span>
                    {{
                      emp.present_address.address
                        ? `${emp.present_address.address}, `
                        : ""
                    }}
                    {{
                      emp.present_address.area
                        ? `${emp.present_address.area.name}, `
                        : ""
                    }}
                    {{
                      emp.present_address.postal_code
                        ? `${emp.present_address.postal_code}, `
                        : ""
                    }}
                    {{
                      emp.present_address.district
                        ? `${emp.present_address.district.name}, `
                        : ""
                    }}
                    {{
                      emp.present_address.state
                        ? `${emp.present_address.state.name}, `
                        : ""
                    }}
                    {{
                      emp.present_address.country
                        ? `${emp.present_address.country.name}.`
                        : ""
                    }}
                  </span>
                </li>
              </ul>

              <div
                class="ms-2 mb-2"
                v-if="
                  emp.permanent_address &&
                  present_and_permanent_address_is_same()
                "
              >
                <strong>
                  Permanent addresss is same as present address.
                </strong>
              </div>
              <div v-else>
                <small
                  class="text-muted text-uppercase"
                  v-if="emp.permanent_address"
                  >Permanent Address</small
                >
                <ul
                  class="list-unstyled mb-4 mt-2"
                  v-if="emp.permanent_address"
                >
                  <li class="d-flex align-items-center mb-3 font-size-12">
                    <i class="fa-solid fa-location-dot mr-2 text-danger"></i>
                    <span>
                      {{
                        emp.permanent_address.address
                          ? `${emp.permanent_address.address}, `
                          : ""
                      }}
                      {{
                        emp.permanent_address.area
                          ? `${emp.permanent_address.area.name}, `
                          : ""
                      }}
                      {{
                        emp.permanent_address.postal_code
                          ? `${emp.permanent_address.postal_code}, `
                          : ""
                      }}
                      {{
                        emp.permanent_address.district
                          ? `${emp.permanent_address.district.name}, `
                          : ""
                      }}
                      {{
                        emp.permanent_address.state
                          ? `${emp.permanent_address.state.name}, `
                          : ""
                      }}
                      {{
                        emp.permanent_address.country
                          ? `${emp.permanent_address.country.name}.`
                          : ""
                      }}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Start office Information History -->
          <div class="card mb-4">
            <div class="card-body">
              <h4 class="text-left">Office Information</h4>
              <div
                  class="card-action-element btn-pinned"
                  v-if="!emp.office_id"
                >
                  <button
                    class="btn btn-label-secondary btn-sm"
                    @click="showAppointmentInfoModalToggle()"
                  >
                    <i class="bx bx-plus-circle"></i> Add Office
                  </button>
                </div>
              <div
               v-if="emp.office && emp.office.name"
                class="table-responsive text-nowrap"
              >
                <table class="table font-size-12">
                  <thead class="table-light">
                    <tr>
                      <th>Office Name</th>
                      <th>Company Name</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody class="table-border-bottom-0">
                    <tr>
                      <td><span v-html="emp.office.name"></span></td>
                      <td>
                        <span v-html="emp.company.company_name"></span>
                      </td>
                      <td class="text-center">
                        <i
                          class="bx bx-edit hand text-primary-link"
                          @click="showAppointmentInfoModalToggle(emp)"
                        ></i>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <!-- NO DATA FOUND -->
                <div
                  v-if="!emp.office_id"
                  class="text-center text-muted mt-3"
                >
                  No office information found
                </div>
            </div>
          </div>
          <!-- End office Information History -->
          <!-- Start Employee Weekends -->
          <div class="card mb-4">
            <div class="card-body">
              <h4 class="text-left">Employee Weekends</h4>
              <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="updateWeekendDays()"
                >
                  <i class="bx bx-plus-circle"></i> Update
                </button>
              </div>
              <div style="display: flex; justify-content: space-between">
                <div
                  class="form-check"
                  v-for="(item, index) in office_weekends"
                  :key="index"
                >
                  <input
                    type="checkbox"
                    @change="select_weekends(item, $event)"
                    class="form-check-input"
                    :id="'weekends' + item.day"
                  />
                  <label
                    class="form-check-label"
                    :for="'weekends' + item.day"
                    >{{ item.name }}</label
                  >
                </div>
              </div>
            </div>

            <h6 style="margin-left: 15px;">Leave Summary: Taken {{totalAbsent}} available  <span v-if="comData">{{comData.days - totalAbsent}}</span> <span v-else>0</span></h6>
          </div>

        

          <div class="card mb-4">
            <div class="card-body">
              <h4 class="text-left">Employee History</h4>
              <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="showEmployeeHistoryModalToggle()"
                >
                  <i class="bx bx-plus-circle"></i> Add History
                </button>
              </div>
              <div
                class="table-responsive text-nowrap"
                v-if="emp.emp_histories && emp.emp_histories.length"
              >
                <table class="table font-size-12">
                  <thead class="table-light">
                    <tr>
                      <th>Date</th>
                      <th>Designation</th>
                      <th>Action</th>
                      <th class="text-center"></th>
                    </tr>
                  </thead>
                  <tbody class="table-border-bottom-0">
                    <tr
                      v-for="(history_item, historyIndex) in emp.emp_histories"
                      :key="historyIndex"
                    >
                      <td><span v-html="dDate(history_item.date)"></span></td>
                      <td>
                        <span v-html="history_item.designation.name"></span>
                      </td>
                      <td style="text-transform: capitalize">
                        <span v-html="history_item.role_name"></span>
                      </td>
                      <td class="text-center">
                        <i
                          class="bx bx-edit hand text-primary-link"
                          @click="showEmployeeHistoryModalToggle(history_item)"
                        ></i>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div class="card mb-4" v-if="has_permission('show_hr_page')">
            <div class="card-body">
              <div style="display: flex; align-items: center;">
                <h4 class="text-left" style="flex: 1;">Supervisor Information</h4>
                <div class="card-action-element btn-pinned">
                  <!-- First time (no data) only Add button -->
                  <button
                    v-if="!supervisorList || !supervisorList.length"
                    class="btn btn-label-secondary btn-sm"
                    @click="openSupervisorModal()"
                  >
                    <i class="bx bx-plus-circle"></i> Add Supervisor
                  </button>
                </div>
              </div>

              <!-- Show table always, with a no data found row if empty -->
              <div class="table-responsive text-nowrap mt-2">
                <table class="table font-size-12">
                  <thead class="table-light">
                    <tr>
                      <th>Supervisor Type</th>
                      <th>Supervisor</th>
                      <th class="text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody class="table-border-bottom-0" v-if="supervisorList && supervisorList.length > 0">
                    <tr v-for="(row, index) in supervisorList" :key="row.id || index">
                      <td style="text-transform: capitalize;">
                        <!-- Add badge by supervisor_type (class uses dashes) -->
                        <span
                          class="supervisor-type-badge"
                          :class="{
                            'hr-manager': row.supervisor_type && row.supervisor_type.toLowerCase().includes('hr'),
                            'line-manager': row.supervisor_type && row.supervisor_type.toLowerCase().includes('line')
                          }"
                        >
                          {{ row.supervisor_type }}
                        </span>
                      </td>
                      <td>{{ row.supervisor_name }}</td>
                      <td class="text-center">
                        <i
                          class="bx bx-edit hand text-primary-link"
                          @click="openSupervisorModal(row)"
                        ></i>
                      </td>
                    </tr>
                  </tbody>
                  <tbody v-else class="table-border-bottom-0">
                    <tr>
                      <td colspan="3" class="text-center text-muted" style="font-size: 15px;">
                        No data found
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div class="card mb-4" v-if="has_permission('show_hr_page')">
              <div class="card-body">
                <div style="display: flex; align-items: center;">
                  <h4 class="text-left" style="flex:1;">Salary : {{cn(form, 'grade.selected_payroll', '')}}</h4>
                  <div class="card-action-element btn-pinned" style="width: 50%; display: flex; align-items: center;">
                    <treeselect
                      :options="grade"
                      @change="grade_change"
                      placeholder="Select Grade"
                      v-model="form.grade.grade_id"
                      style="flex: 1;"
                    />
                    <button
                      v-if="payrollAlreadyUpdated"
                      class="btn btn-sm btn-primary"
                      @click="openEditModal"
                      style="margin-left: 10px; padding: 0.25rem 0.6rem; font-size: 12px; height: 32px;"
                    >
                      Edit Payroll
                    </button>
                  </div>
                </div>
                <div style="display: flex; justify-content: space-between">
                  <!-- <table></table>payrollList -->
                  <table class="table font-size-12">
                      <thead class="table-light">
                      <tr>
                          <th>SL.</th>
                          <th>Payroll name</th>
                          <th class="text-right">Amount</th>
                      </tr>
                      </thead>
                      <tbody
                      class="table-border-bottom-0"
                      v-if="payrollList && payrollList.length > 0" >
                      <tr v-for="(item, index) in payrollList" :key="index">
                              
                          <td>{{ index + 1 }}</td>
                          <td>{{ cn(item, 'payroll_head.name', '') }}</td>
                          <td class="text-right">
                            {{cn(item, 'amount', '')}}
                          </td>
                      </tr>
                      </tbody>
                      <tbody v-else class="table-border-bottom-0">
                      <tr>
                          <th colspan="3" class="text-center">
                          <span v-if="payrollList === null"
                              >Processing...</span
                          >
                          <span v-else class="text-danger">
                              <i class="fa fa-exclamation-triangle"></i>
                              Found no data.
                          </span>
                          </th>
                      </tr>
                      </tbody>
                      <tfoot>
                      <tr>
                          <th colspan="2">Total Amount</th>
                          <th class="text-right" style="color:black;">{{ parseFloat(totalAmountEmployee).toFixed(2) }}</th>
                      </tr>
                      </tfoot>
                  </table>
                </div>
              </div>
          </div>

            <div class="card mb-4" v-if="has_permission('show_hr_page')">
            <div class="card-body">
              <div style="display: flex;">
                <h4 class="text-left">Salary History</h4>
              </div>
              <div style="display: flex; justify-content: space-between">
                <!-- <table></table>payrollList -->
                <table class="table font-size-12">
                    <thead class="table-light">
                    <tr>
                        <th>SL.</th>
                        <th>Date</th>
                        <th>Grade</th>
                        <th class="text-right">Amount</th>
                    </tr>
                    </thead>
                    <tbody
                    class="table-border-bottom-0"
                    v-if="empData && empData.length > 0" >
                    <tr v-for="(item, index) in empData" :key="index">
                            
                        <td>{{ index + 1 }}</td>
                        <td>{{ dateFormate(item.created_at) }}</td>
                        <td>{{ cn(item, 'grade.name', '') }}</td>
                        <td class="text-right" style="color: black !important;">
                        {{item.amount}}
                        </td>
                    </tr>
                    </tbody>
                    <tbody v-else class="table-border-bottom-0">
                    <tr>
                        <th colspan="3" class="text-center">
                        <span v-if="empData == null"
                            >Processing...</span
                        >
                        <span v-else class="text-danger">
                            <i class="fa fa-exclamation-triangle"></i>
                            Found no data.
                        </span>
                        </th>
                    </tr>
                    </tbody>
                    <!-- <tfoot>
                    <tr>
                        <th colspan="2">Total Amount</th>
                        <th class="text-right">{{ parseFloat(totalAmountEmployee).toFixed(2) }}</th>
                    </tr>
                    </tfoot> -->
                </table>
              </div>
            </div>
          </div>
        </div>

        <!--Start Personal Information -->

        <div class="col-xl-8 col-lg-7 col-md-7">
          <!--Start  Education -->
          <div class="card card-action mb-4">
            <div class="card-header align-items-center">
              <h5 class="card-action-title mb-0">
                <i class="bx bxs-graduation bx-sm me-2"></i>Education
              </h5>
              <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="showEducationModalToggle()"
                >
                  <i class="bx bx-plus-circle"></i> Add Education
                </button>
              </div>
            </div>
            <div
              class="card-body"
              v-if="emp.employee_educations && emp.employee_educations.length"
            >
              <ul class="timeline ms-2">
                <li
                  class="timeline-item timeline-item-transparent font-size-12"
                  v-for="(education, eduIndex) in emp.employee_educations"
                  :key="eduIndex"
                >
                  <span class="timeline-point timeline-point-success"></span>
                  <div class="timeline-event">
                    <div class="timeline-header">
                      <h6
                        class="mb-0"
                        v-html="
                          education.course_level
                            ? education.course_level.name
                            : ''
                        "
                      ></h6>
                      <div class="text-center">
                        <div class="avatar avatar-sm flex-shrink-0">
                          <span
                            class="avatar-initial rounded-circle bg-label-success"
                          >
                            <span v-html="education.duration"></span>
                          </span>
                        </div>
                        <div class="text-success">
                          {{ education.duration > 1 ? "Years" : "Year" }}
                        </div>
                      </div>
                      <i
                        class="bx bx-edit hand text-primary-link"
                        @click="showEducationModalToggle(education)"
                      ></i>
                    </div>
                    <div class="text-primary">
                      <span class="fw-semibold mx-2">Institute: </span>
                      <span v-html="education.institute_name"></span>
                    </div>
                    <div>
                      <span class="fw-semibold mx-2"
                        >Group Or Course Title:
                      </span>
                      <span
                        v-html="education.edu_group_or_concentration"
                      ></span>
                    </div>
                    <div>
                      <span class="fw-semibold mx-2">Passing Year: </span>
                      <span v-html="education.year_of_passing"></span>
                    </div>
                    <div>
                      <span class="fw-semibold mx-2"
                        >{{
                          education.result_type
                            ? education.result_type.name
                            : ""
                        }}:
                      </span>
                      <span
                        v-if="
                          education.result_type &&
                          education.result_type.name === 'Grade'
                        "
                        v-html="
                          `${education.grade} out of ${education.grade_scale}`
                        "
                      ></span>
                      <span v-else v-html="`${education.marks}`"></span>
                    </div>
                    <div v-if="education.institute_country" class="text-info">
                      <span class="fw-semibold mx-2"
                        >Foreign Institute Country:
                      </span>
                      <span v-html="education.institute_country.name"></span>
                    </div>
                    <div v-if="education.document">
                      <span class="fw-semibold mx-2">Certificate: </span>
                      <a
                        :href="education.document.document_url"
                        download="download"
                        target="_blank"
                        >{{ cn(education, 'document.original_name', '') }}</a
                      >
                    </div>
                  </div>
                </li>
                <li class="timeline-end-indicator">
                  <i class="bx bx-check-circle"></i>
                </li>
              </ul>
            </div>
          </div>
          <!--End Education -->

          <!--Start Training -->
          <div class="card card-action mb-4">
            <div class="card-header align-items-center">
              <h5 class="card-action-title mb-0">
                <i class="bx bxs-institution bx-sm me-2"></i>Training & Certificates
              </h5>
              <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="showTrainingModalToggle()"
                >
                  <i class="bx bx-plus-circle"></i> Add Training & Certificates
                </button>
              </div>
            </div>
            <div
              class="card-body"
              v-if="emp.employee_trainings && emp.employee_trainings.length"
            >
              <ul class="timeline ms-2">
                <li
                  class="timeline-item timeline-item-transparent"
                  v-for="(training, eduIndex) in emp.employee_trainings"
                  :key="eduIndex"
                >
                  <span class="timeline-point timeline-point-info"></span>
                  <div class="timeline-event">
                    <div class="timeline-header mb-2">
                      <h6
                        class="mb-0"
                        v-if="training.training_title"
                        v-html="training.training_title"
                      ></h6>
                      <div class="text-center">
                        <i
                          class="bx bx-edit hand text-primary-link"
                          @click="showTrainingModalToggle(training)"
                        ></i>
                      </div>
                    </div>
                    <div v-if="training.institute">
                      <span class="fw-semibold mx-2">Institute: </span>
                      <span v-html="training.institute"></span>
                    </div>
                    <div v-if="training.country">
                      <span class="fw-semibold mx-2">Country: </span>
                      <span v-html="training.country.name"></span>
                    </div>
                    <div v-if="training.training_year">
                      <span class="fw-semibold mx-2">Training Year: </span>
                      <span v-html="training.training_year"></span>
                    </div>
                    <div v-if="training.duration">
                      <span class="fw-semibold mx-2">Duration: </span>
                      <span v-html="`${training.duration}`"></span>
                    </div>
                    <div v-if="training.location">
                      <span class="fw-semibold mx-2">Location: </span>
                      <span v-html="training.location"></span>
                    </div>
                    <div v-if="training.description">
                      <span class="fw-semibold mx-2">Description: </span>
                      <span v-html="training.description"></span>
                    </div>
                    <div v-if="training.document">
                      <span class="fw-semibold mx-2">Certificate: </span>
                      <a
                        :href="training.document.document_url"
                        download="download"
                        target="_blank"
                        >{{ cn(training, 'document.original_name', '') }}</a
                      >
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <!--End Training -->

          <!--Start Work Experience -->
          <div class="card card-action mb-4">
            <div class="card-header align-items-center">
              <h5 class="card-action-title mb-0">
                <i class="bx bx-list-ul bx-sm me-2"></i>Work Experience
              </h5>
              <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="showWorkExperienceModalToggle()"
                >
                  <i class="bx bx-plus-circle"></i> Add Work Experience
                </button>
              </div>
            </div>
            <div
              class="card-body"
              v-if="emp.employments && emp.employments.length"
            >
              <ul class="timeline ms-2 ">
                <li
                  class="timeline-item timeline-item-transparent font-size-12"
                  v-for="(employeement, eduIndex) in emp.employments"
                  :key="eduIndex"
                >
                  <span class="timeline-point timeline-point-info"></span>
                  <div class="timeline-event">
                    <div class="timeline-header">
                      <h6
                        class="mb-0 text-primary"
                        v-if="employeement.organization_name"
                        v-html="employeement.organization_name"
                      ></h6>
                      <i
                        class="bx bx-edit hand text-primary-link"
                        @click="showWorkExperienceModalToggle(employeement)"
                      ></i>
                    </div>
                    <div v-if="employeement.designation">
                      <span class="fw-semibold mx-2">Designation: </span>
                      <span v-html="employeement.designation"></span>
                    </div>
                    <div v-if="employeement.start_date">
                      <span class="fw-semibold mx-2">Job Duration: </span>
                      <span
                        v-if="employeement.start_date"
                        v-html="dDate(employeement.start_date)"
                      ></span>
                      <span> - </span>
                      <span
                        v-if="
                          employeement.start_date && employeement.still_working
                        "
                        v-html="'Still Working'"
                      ></span>
                      <span v-else v-html="dDate(employeement.end_date)"></span>

                      <span
                        v-if="
                          employeement.start_date && employeement.still_working
                        "
                      >
                        ({{ ageFullCount(employeement.start_date) }})
                      </span>
                      <span
                        v-if="
                          employeement.start_date &&
                          employeement.end_date &&
                          !employeement.still_working
                        "
                      >
                        ({{
                          ageFullCount(
                            employeement.start_date,
                            employeement.end_date
                          )
                        }})
                      </span>
                    </div>
                    <div v-if="employeement.country">
                      <span class="fw-semibold mx-2"
                        >Foreign Organization Country:
                      </span>
                      <span v-html="employeement.country.name"></span>
                    </div>
                    <div v-if="employeement.location">
                      <span class="fw-semibold mx-2">Location: </span>
                      <span v-html="employeement.location"></span>
                    </div>
                    <div v-if="employeement.responsibility" class="mt-2">
                      <span class="fw-semibold mx-2">Responsibility: </span>
                      <span v-html="employeement.responsibility"></span>
                    </div>
                    <div v-if="employeement.document">
                      <span class="fw-semibold mx-2">Certificate: </span>
                      <a
                        :href="employeement.document.document_url"
                        download="download"
                        target="_blank"
                        >{{ cn(employeement, 'document.original_name', '') }}</a
                      >
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <!--End Work Experience -->

          <!--Start Language Proficiency -->
          <div class="card card-action mb-4">
            <div class="card-header align-items-center">
              <h5 class="card-action-title mb-0">
                <i class="fa fa-language me-2"></i>Language Proficiency
              </h5>
              <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="showLanguageModalToggle()"
                >
                  <i class="bx bx-plus-circle"></i> Add Language Proficiency
                </button>
              </div>
            </div>
            <div
              class="table-responsive text-nowrap"
              v-if="
                emp.language_proficiencies && emp.language_proficiencies.length
              "
            >
              <table class="table font-size-12">
                <thead class="table-light">
                  <tr>
                    <th>Language</th>
                    <th>Reading</th>
                    <th>Writing</th>
                    <th>Speaking</th>
                    <th class="text-center">Action</th>
                  </tr>
                </thead>
                <tbody class="table-border-bottom-0">
                  <tr
                    v-for="(
                      language_prof, langIndex
                    ) in emp.language_proficiencies"
                    :key="langIndex"
                  >
                    <td><strong v-html="language_prof.language"></strong></td>
                    <td>
                      <span
                        v-if="language_prof.reading_info"
                        v-html="language_prof.reading_info.name"
                      ></span>
                    </td>
                    <td>
                      <span
                        v-if="language_prof.writing_info"
                        v-html="language_prof.writing_info.name"
                      ></span>
                    </td>
                    <td>
                      <span
                        v-if="language_prof.speaking_info"
                        v-html="language_prof.speaking_info.name"
                      ></span>
                    </td>
                    <td class="text-center">
                      <i
                        class="bx bx-edit hand text-primary-link"
                        @click="showLanguageModalToggle(language_prof)"
                      ></i>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <!--End Language Proficiency -->

          <!--Start Reference -->
          <div class="card card-action mb-4 card-references">
            <div class="card-header align-items-center">
              <h5 class="card-action-title mb-0">
                <!-- <i class="fa fa-connectdevelop me-2"></i>Reference -->
                <i class="bx bx-border-all bx-sm me-2"></i>Reference
              </h5>
              <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="showReferenceModalToggle()"
                >
                  <i class="bx bx-plus-circle"></i> Add Reference
                </button>
              </div>
            </div>
            <table
              class="table table-sm table-hover font-size-15"
              v-if="emp.references && emp.references.length"
            >
              <thead class="table-light">
                <tr>
                  <th class="text-center">SL</th>
                  <th>Personal Info</th>
                  <th>Contact</th>
                  <th>Relation</th>
                  <th class="text-center">Action</th>
                </tr>
              </thead>
              <tbody class="table-border-bottom-0">
                <tr
                  v-for="(reference, refIndex) in emp.references"
                  :key="refIndex"
                >
                  <td class="align-middle text-center p-0">
                    <span class="d-font-size">{{ refIndex + 1 }}</span>
                  </td>
                  <td class="align-middle">
                    <span class="d-font-size d-block lh-2">
                      {{ cn(reference, 'name', '') }}
                    </span>
                    <small
                      v-if="reference.organization"
                      class="hand"
                      v-tooltip="'Organization'"
                    >
                      <i class="fa fa-university" aria-hidden="true"></i>
                      {{ cn(reference, 'organization', '') }}
                    </small>
                    <small
                      class="hand ms-1"
                      v-if="reference.designation"
                      v-tooltip="'Designation'"
                    >
                      <i class="fa fa-user-o" aria-hidden="true"></i>
                      {{ cn(reference, 'designation', '') }}
                    </small>
                  </td>
                  <td class="align-middle">
                    <small
                      v-if="reference.parsed_phone_no"
                      class="d-block lh-2"
                    >
                      <i class="fa fa-phone" aria-hidden="true"></i>
                      {{ cn(reference, 'parsed_phone_no', '') }}
                    </small>
                    <small class="lh-2" v-if="reference.email">
                      <i class="fa fa-envelope-o" aria-hidden="true"></i>
                      {{ cn(reference, 'email', '') }}
                    </small>
                    <small class="d-block" v-if="reference.address">
                      <i class="fa fa-map-marker" aria-hidden="true"></i>
                      Address:
                      {{ cn(reference, 'address', '') }}
                    </small>
                  </td>
                  <td class="align-middle">
                    <small
                      v-if="reference.relation"
                      v-html="reference.relation"
                    ></small>
                  </td>
                  <td class="text-center align-middle" style="width: 110px">
                    <div class="icon-hover">
                      <i
                        class="fa fa-edit text-primary"
                        @click="showReferenceModalToggle(reference)"
                      ></i>
                    </div>
                    <div
                      class="icon-hover"
                      v-on:click="delete_reference(reference)"
                    >
                      <i class="fa fa-trash-o text-danger"></i>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <!--End Reference -->

          <!--Start Document Section -->
          <div class="card card-action mb-4 wait_me_document_section">
            <div class="card-header align-items-center">
              <h5 class="card-action-title mb-0">
                <i class="bx bx-file bx-sm me-2"></i>Document Section
              </h5>
              <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="showDocumentModalToggle()"
                >
                  <i class="bx bx-plus-circle"></i> Add Document
                </button>
              </div>
            </div>

            <table class="table font-size-12" v-if="emp.documents && emp.documents.length">
              <thead class="table-light">
                <tr>
                  <th>SL.</th>
                  <th>Document Type</th>
                  <th class="text-center">Document</th>
                  <th>Uploaded At</th>
                  <th class="text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="table-border-bottom-0">
                <tr
                  v-for="(document, docIndex) in emp.documents"
                  :key="docIndex"
                >
                  <td>
                    <span class="d-font-size">
                      {{ docIndex + 1 }}
                    </span>
                  </td>
                  <td>
                    <span
                      class="d-font-size"
                      v-if="document.document_type"
                      v-html="document.document_type.name"
                    >
                    </span>
                  </td>
                  <td class="text-center">
                    <a
                      class="icon-hover"
                      :href="document.document_url"
                      download="download"
                      target="_blank"
                      v-tooltip="'Click to Download'"
                    >
                      <i :class="file_icon_class(document.extension)"></i>
                    </a>
                  </td>
                  <td>
                    <small class="d-font-size text-secondary">
                      <i class="fa fa-clock"></i>
                      {{ dDate(document.created_at) }}
                    </small>
                    <small v-if="document.created_at && document.creator"
                      >&bull;</small
                    >
                    <small class="ms-1" v-if="document.creator">
                      <i class="fa fa-user"></i>
                      {{ document.creator.name }}
                    </small>
                  </td>
                  <td class="text-center">
                    <div
                      class="icon-hover"
                      v-tooltip="'Remove Document'"
                      v-on:click="deleteAttachment(document)"
                    >
                      <i class="fa fa-trash-o text-danger"></i>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <!--End Document Section -->

          <!--Start bank details Section -->
          <div class="card card-action mb-4 wait_me_bank_details_section">
            <div class="card-header align-items-center">
              <h5 class="card-action-title mb-0">
                <i class="fa fa-bank me-2"></i>Bank Details
              </h5>
              <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="show_add_edit_bank_form()"
                >
                  <i class="bx bx-plus-circle"></i> Add Bank Info
                </button>
              </div>
            </div>

            <table
              class="table font-size-12"
              v-if="emp.bank_details && emp.bank_details.length"
            >
              <thead class="table-light">
                <tr>
                  <th>SL.</th>
                  <th>Account Info</th>
                  <th>Bank Details</th>
                  <th>Created At</th>
                  <th class="text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="table-border-bottom-0">
                <tr v-for="(bd, bd_index) in emp.bank_details" :key="bd_index">
                  <td class="align-middle">
                    <span class="d-font-size">
                      {{ bd_index + 1 }}
                    </span>
                  </td>
                  <td class="align-middle">
                    <span
                      class="d-font-size d-block lh-11"
                      v-if="bd.account_name"
                    >
                      Acc Name: {{ bd.account_name }}
                    </span>
                    <span class="d-font-size" v-if="bd.account_number">
                      Acc No: {{ bd.account_number }}
                    </span>
                  </td>
                  <td class="align-middle">
                    <span class="d-font-size d-block lh-1" v-if="bd.bank_name">
                      Bank:
                      {{ bd.bank_name }}
                    </span>
                    <span class="d-font-size" v-if="bd.branch_name">
                      Branch: {{ bd.branch_name }}
                    </span>
                    <span class="d-font-size d-block" v-if="bd.other_details">
                      Other Details: {{ bd.other_details }}
                    </span>
                  </td>
                  <td class="align-middle">
                    <small class="d-font-size text-secondary">
                      <i class="fa fa-clock"></i>
                      {{ dDate(bd.created_at) }}
                    </small>
                    <small v-if="bd.created_at && bd.creator">&bull;</small>
                    <small class="ms-1" v-if="bd.creator">
                      <i class="fa fa-user"></i>
                      {{ bd.creator.name }}
                    </small>
                  </td>
                  <td class="text-center align-middle">
                    <div
                      class="icon-hover"
                      v-on:click="edit_emp_bank_details(bd)"
                    >
                      <i class="fa fa-edit text-info"></i>
                    </div>
                    <div
                      class="icon-hover"
                      v-on:click="delete_emp_bank_details(bd)"
                    >
                      <i class="fa fa-trash-o text-danger"></i>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>


          <!--End of Bank details Section -->

            <div class="card card-action mb-4 wait_me_bank_details_section" v-if="has_permission('show_hr_page')">
            <div class="card-header align-items-center">
              <h5 class="card-action-title mb-0">
                <i class="fa fa-bank me-2"></i>Payment History
              </h5>
              <!-- <div class="card-action-element btn-pinned">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="show_add_edit_bank_form()"
                >
                  <i class="bx bx-plus-circle"></i> Add Bank Info
                </button>
              </div> -->
            </div>

            <table
              class="table font-size-12"
              v-if="ePay && ePay.length"
              style="font-size:12px"
            >
              <thead class="table-light">
                <tr>
                  <th>SL.</th>
                  <th>Date</th>
                  <th>Month/Year</th>
                  <th>Remarks</th>
                  <th>Document</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody class="table-border-bottom-0">
                <tr v-for="(item, bd_index) in ePay" :key="bd_index">
                  <td class="align-middle">
                    <span class="d-font-size">
                      {{ bd_index + 1 }}
                    </span>
                  </td>
                  
                  <td class="align-middle">
                   {{dateFormate(item.created_at)}}
                  </td>
                  <td class="align-middle">
                   {{item.e_pay_month.month}}/{{item.e_pay_month.year}}
                  </td>

                  <td class="align-middle">
                   {{item.remarks}}
                  </td>
                  <td class="align-middle">
                    <a :href="item.image_url" download="download" target="_blank"><i class="fa fa-file-image-o" aria-hidden="true"></i></a>
                  </td>

                   <td class="align-middle">
                   {{item.amount}}
                  </td>
                 
                </tr>
              </tbody>
            </table>
          </div>

        </div>

        <!-- <div class="col-xl-4 col-lg-6 col-md-6">
                  
                 </div> -->
      </div>

      <b-modal ref="personalInfoModal" size="xl" hide-footer>
        <template #modal-title>
          <span class="text-primary">Edit Personal Information</span>
        </template>

        <personal-info-modal
          :jobApplicantInfo="emp"
          :job_vacancy_id="emp.job_vacancy_id"
          v-on:personalInfoModalToggle="personalInfoModalToggle"
          v-on:getApplicantById="getApplicantData"
        />
      </b-modal>

      <b-modal ref="educationModal" size="xl" hide-footer>
        <template #modal-title>
          <span class="text-primary"
            >{{ editEducationItem ? "Edit" : "Add New" }} Education</span
          >
        </template>

        <education-modal
          :jobApplicantInfo="emp"
          :education="editEducationItem"
          v-on:educationModalToggle="educationModalToggle"
          v-on:getApplicantById="getApplicantData"
        />
      </b-modal>

      <b-modal ref="trainingModal" size="xl" hide-footer>
        <template #modal-title>
          <span class="text-primary"
            >{{ editTrainingItem ? "Edit" : "Add New" }} Training & Certificates</span
          >
        </template>

        <training-modal
          :jobApplicantInfo="emp"
          :training="editTrainingItem"
          v-on:trainingModalToggle="trainingModalToggle"
          v-on:getApplicantById="getApplicantData"
        />
      </b-modal>

      <b-modal ref="workExperienceModal" size="xl" hide-footer>
        <template #modal-title>
          <span class="text-primary"
            >{{ editWorkExperienceItem ? "Edit" : "Add New" }} Work
            Experience</span
          >
        </template>

        <employment-modal
          :jobApplicantInfo="emp"
          :employment="editWorkExperienceItem"
          v-on:workExperienceModalToggle="workExperienceModalToggle"
          v-on:getApplicantById="getApplicantData"
        />
      </b-modal>

      <b-modal ref="languageModal" size="xl" hide-footer>
        <template #modal-title>
          <span class="text-primary"
            >{{ editLanguageItem ? "Edit" : "Add New" }} Language
            Proficiency</span
          >
        </template>

        <language-modal
          :jobApplicantInfo="emp"
          :language_prof="editLanguageItem"
          v-on:languageModalToggle="languageModalToggle"
          v-on:getApplicantById="getApplicantData"
        />
      </b-modal>

      <b-modal ref="referenceModal" size="xl" hide-footer>
        <template #modal-title>
          <span class="text-primary"
            >{{ editReferenceItem.id ? "Edit" : "Add New" }} Reference</span
          >
        </template>

        <reference-modal
          :jobApplicantInfo="emp"
          :reference="editReferenceItem"
          v-on:referenceModalToggle="referenceModalToggle"
          v-on:getApplicantById="getApplicantData"
        />
      </b-modal>

      <b-modal ref="documentModal" size="lg" hide-footer>
        <template #modal-title>
          <span class="text-primary">Upload New Document</span>
        </template>

        <document-modal
          :jobApplicantInfo="emp"
          :document="editDocumentItem"
          v-on:documentModalToggle="documentModalToggle"
          v-on:getApplicantById="getApplicantData"
        />
      </b-modal>

      <b-modal ref="add_edit_bank_details_modal" centered hide-footer>
        <template #modal-title> Add / Edit Bank Details </template>

        <div class="add-edit-bank-details">
          <div class="row g-3 mb-1">
            <div class="col">
              <label class="form-label">
                Account Name <span class="text-danger">*</span>
              </label>
              <input
                type="text"
                class="form-control form-control-sm"
                v-model="form.bank_details.account_name"
                placeholder="Account Name"
              />
            </div>
            <div class="col">
              <label class="form-label">
                Account Number <span class="text-danger">*</span>
              </label>
              <input
                type="text"
                class="form-control form-control-sm"
                v-model="form.bank_details.account_number"
                placeholder="Account Number"
              />
            </div>
          </div>
          <div class="row g-3 mb-1">
            <div class="col">
              <label class="form-label">
                Bank Name
                <span class="text-danger">*</span>
              </label>
              <input
                type="text"
                class="form-control form-control-sm"
                v-model="form.bank_details.bank_name"
                placeholder="Bank Name"
              />
            </div>
            <div class="col">
              <label class="form-label">
                Branch Name
                <span class="text-danger">*</span>
              </label>
              <input
                type="text"
                class="form-control form-control-sm"
                v-model="form.bank_details.branch_name"
                placeholder="Branch Name"
              />
            </div>
          </div>
          <div class="row mb-3">
            <div class="col">
              <label class="form-label"> Other Details (Optional) </label>
              <input
                type="text"
                class="form-control form-control-sm"
                v-model="form.bank_details.other_details"
                placeholder="Other details here..."
              />
            </div>
          </div>
          <div class="row">
            <div class="col text-right">
              <button
                type="button"
                class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.add_edit_bank_details_modal.hide()"
              >
                Cancel
              </button>
              <button
                type="button"
                class="btn btn-success btn-sm waves-effect waves-float waves-light"
                v-on:click="add_edit_bank_details()"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </b-modal>

      <b-modal ref="employee_history" centered hide-footer>
        <template #modal-title>
          {{ editEmployeeHistoryItem ? "Add New" : "Edit" }} Employee History
        </template>

        <div class="add-edit-emp-history">
          <div class="row g-3 mb-1">
            <div class="col">
              <label class="form-label">
                Date <span class="text-danger">*</span>
              </label>
              <flat-pickr
                id="start_date"
                v-model="form.emp_histories.date"
                :config="flatPickrConfigs"
                class="form-control"
                placeholder="Select Date"
              />
            </div>

            <div class="col">
              <label class="form-label">
                Designation <span class="text-danger">*</span>
              </label>
              <treeselect
                :options="designations"
                placeholder="Select Designation"
                v-model="form.emp_histories.designation_id"
              />
            </div>

            <div class="col">
              <label class="form-label">
                Action<span class="text-danger">*</span>
              </label>
              <treeselect
                :options="actions"
                placeholder="Select Action"
                v-model="form.emp_histories.role_name"
              />
            </div>
          </div>
          <div class="row">
            <div class="col text-right">
              <button
                type="button"
                class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.employee_history.hide()"
              >
                Cancel
              </button>
              <button
                type="button"
                class="btn btn-success btn-sm waves-effect waves-float waves-light"
                v-on:click="add_edit_employee_history()"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </b-modal>
      <b-modal ref="appointment_info_history" centered hide-footer>
        <template #modal-title>
          {{ editAppointmentInfoItem ? "Update Office Information" : "Add New Office Information" }}
        </template>

        <div class="add-edit-emp-history">
          <div class="row g-3 mb-1">
            <div class="col">
              <label class="form-label">
                Office Name<span class="text-danger">*</span>
              </label>
              <treeselect
                :options="officeDropdownList"
                placeholder="Select Action"
                v-model="form.officeInfoForm.office_id"
              />
            </div>
          </div>
          <div class="row mt-3">
            <div class="col text-right">
              <button
                type="button"
                class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.appointment_info_history.hide()"
              >
                Cancel
              </button>
              <button
                type="button"
                class="btn btn-success btn-sm waves-effect waves-float waves-light"
                v-on:click="add_edit_office_history()"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </b-modal>
      <b-modal ref="employee_salary_statement" centered hide-footer>
        <template #modal-title>
          Salary Statement
        </template>

        <div class="search-employee-salary-statement">
          <div class="row g-3 mb-1">
            <div class="col">
              <label class="form-label">
                Start Date <span class="text-danger">*</span>
              </label>
              <flat-pickr
                id="start_date"
                v-model="form.employee_salary_statement.start_date"
                :config="flatPickrConfigs"
                class="form-control"
                placeholder="Select Start Date"
              />
            </div>
            <div class="col">
              <label class="form-label">
                End Date <span class="text-danger">*</span>
              </label>
              <flat-pickr
                id="end_date"
                v-model="form.employee_salary_statement.end_date"
                :config="flatPickrConfigs"
                class="form-control"
                placeholder="Select End Date"
              />
            </div>
          </div>
          <div class="row">
            <div class="col text-right">
              <button
                type="button"
                class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.employee_salary_statement.hide()"
              >
                Cancel
              </button>
              <button
                type="button"
                class="btn btn-success btn-sm waves-effect waves-float waves-light"
                v-on:click="search_employee_salary_statement()"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </b-modal>
      <b-modal size="md" ref="supervisorModal">
        <template #modal-title>
          <span class="text-primary">HR & Line Manager</span>
        </template>

        <div class="row">
          <div class="col-md-12 mb-2">
            <label class="form-label">
              HR Manager
            </label>
            <treeselect
              :options="employeeOptions"
              v-model="supervisorForm.hr_manager_id"
              placeholder="Select HR Manager"
            />
          </div>

          <div class="col-md-12 mb-2">
            <label class="form-label">
              Line Manager
            </label>
            <treeselect
              :options="employeeOptions"
              v-model="supervisorForm.line_manager_id"
              placeholder="Select Line Manager"
            />
          </div>
        </div>

        <template #modal-footer>
          <button
            type="button"
            class="btn btn-danger btn-sm mr-2"
            @click="$refs.supervisorModal.hide()"
          >
            Cancel
          </button>
          <button
            v-if="supervisorForm.id"
            type="button"
            class="btn btn-success btn-sm"
            @click="saveSupervisors"
          >
            Save
          </button>
          <button
            v-else
            type="button"
            class="btn btn-success btn-sm"
            @click="saveSupervisors"
          >
            Update
          </button>
        </template>
      </b-modal>
      <vue-html2pdf 
          ref="employeeAppointmentLetterPdf" 
          :image="{ type: 'jpg', quality: 1 }" 
          :show-layout="false" 
          :float-layout="true"
          :enable-download="true" 
          :preview-modal="false" 
          :paginate-elements-by-height="1400"
          :filename="employeeItemInfo && employeeItemInfo.first_name ? `Appointment Letter of ${employeeItemInfo.first_name} (${employeeItemInfo.employee_code})` : 'Appointment Letter'" 
          :pdf-quality="2" 
          :manual-pagination="true" 
          pdf-format="a4"
          :pdf-margin="10" 
          pdf-orientation="portrait" 
          pdf-content-width="800px" 
        >
          <section slot="pdf-content">
            <appointment-letter-content v-if="employeeItemInfo" :employeeItemInfo="employeeItemInfo" />
          </section>
        </vue-html2pdf>
        <vue-html2pdf 
          ref="employeeNocLetterPdf" 
          :image="{ type: 'jpg', quality: 1 }" 
          :show-layout="false" 
          :float-layout="true"
          :enable-download="true" 
          :preview-modal="false" 
          :paginate-elements-by-height="1400"
          :filename="employeeItemInfo && employeeItemInfo.first_name ? `NOC Letter of ${employeeItemInfo.first_name} (${employeeItemInfo.employee_code})` : 'NOC Letter'" 
          :pdf-quality="2" 
          :manual-pagination="true" 
          pdf-format="a4"
          :pdf-margin="10" 
          pdf-orientation="portrait" 
          pdf-content-width="800px" 
        >
          <section slot="pdf-content">
            <noc-letter-content v-if="employeeItemInfo" :employeeItemInfo="employeeItemInfo" />
          </section>
        </vue-html2pdf>
        <vue-html2pdf 
          ref="employeeExperienceLetterPdf" 
          :image="{ type: 'jpg', quality: 1 }" 
          :show-layout="false" 
          :float-layout="true"
          :enable-download="true" 
          :preview-modal="false" 
          :paginate-elements-by-height="1400"
          :filename="employeeItemInfo && employeeItemInfo.first_name ? `Experience Letter of ${employeeItemInfo.first_name} (${employeeItemInfo.employee_code})` : 'Experience Letter'" 
          :pdf-quality="2" 
          :manual-pagination="true" 
          pdf-format="a4"
          :pdf-margin="10" 
          pdf-orientation="portrait" 
          pdf-content-width="800px" 
        >
          <section slot="pdf-content">
            <experience-letter-content v-if="employeeItemInfo" :employeeItemInfo="employeeItemInfo" :emailTemplate="emailTemplate" />
          </section>
        </vue-html2pdf>
        <vue-html2pdf 
          ref="employeeSalaryStatementPdf" 
          :image="{ type: 'jpg', quality: 1 }" 
          :show-layout="false" 
          :float-layout="true"
          :enable-download="true" 
          :preview-modal="false" 
          :paginate-elements-by-height="1400"
          :filename="employeeItemInfo && employeeItemInfo.first_name ? `Salary Statement of ${employeeItemInfo.first_name} (${employeeItemInfo.employee_code})` : 'Salary Statement'" 
          :pdf-quality="2" 
          :manual-pagination="true" 
          pdf-format="a4"
          :pdf-margin="10" 
          pdf-orientation="portrait" 
          pdf-content-width="800px" 
        >
          <section slot="pdf-content">
            <salary-statement-content v-if="employeeItemInfo" :employeeItemInfo="employeeItemInfo" :ePay="ePay"/>
          </section>
        </vue-html2pdf>
        <vue-html2pdf 
          ref="employeeSalaryCertificatePdf" 
          :image="{ type: 'jpg', quality: 1 }" 
          :show-layout="false" 
          :float-layout="true"
          :enable-download="true" 
          :preview-modal="false" 
          :paginate-elements-by-height="1400"
          :filename="employeeItemInfo && employeeItemInfo.first_name ? `Salary Certificate of ${employeeItemInfo.first_name} (${employeeItemInfo.employee_code})` : 'Salary Certificate'" 
          :pdf-quality="2" 
          :manual-pagination="true" 
          pdf-format="a4"
          :pdf-margin="10" 
          pdf-orientation="portrait" 
          pdf-content-width="800px" 
        >
          <section slot="pdf-content">
            <salary-certificate-content v-if="employeeItemInfo" :employeeItemInfo="employeeItemInfo" :payrollList="payrollList"/>
          </section>
        </vue-html2pdf>

    </main-layout>

    <b-modal size="md" ref="payrollModel">
      <template #modal-title>
        <span class="text-primary"> Payroll List</span>
      </template>

      <div class="row">
        <div class="col">
          <label class="form-label">
            Effective Date <span class="text-danger">*</span>
          </label>
          <flat-pickr
            id="start_date"
            v-model="form.grade.effective_date"
            :config="flatPickrConfigsd"
            class="form-control"
            placeholder="Select Date"
          />
        </div>
        <div class="col-md-12" style="margin-top: 10px;">
          <table class="table font-size-12">
            <thead class="table-light">
              <tr>
                <th style="color: white !important;">SL.</th>
                <th style="color: white !important;">Payroll name</th>
                <th class="text-right" style="color: white !important;">Amount</th>
              </tr>
            </thead>
            <tbody
              class="table-border-bottom-0"
              v-if="gradeStructureListData && gradeStructureListData.length > 0"
            >
              <tr v-for="(item, index) in gradeStructureListData" :key="index">
                <td>{{ index + 1 }}</td>
                <td>{{ cn(item, 'payroll_head_name', '') }}</td>
                <td class="text-right">
                  <input
                    type="number"
                    v-model="item.amount"
                    @input="calculateTotal"
                    placeholder="Enter Amount"
                    class="form-control"
                  />
                </td>
              </tr>
            </tbody>
            <tbody v-else class="table-border-bottom-0">
              <tr>
                <th colspan="3" class="text-center">
                  <span v-if="gradeStructureListData === null"
                    >Processing...</span
                  >
                  <span v-else class="text-danger">
                    <i class="fa fa-exclamation-triangle"></i>
                    Found no data.
                  </span>
                </th>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th colspan="2">Total Amount</th>
                <th class="text-right">{{ totalAmount }}</th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      
      <template #modal-footer>
        <div class="row mt-1 align-items-center">
          <div class="col text-right">
            <div style="display: inline-flex; align-items: center;">
              <!-- Checkbox for sending email (checkbox at left start, aligned better, margin right consistent) -->
              <label class="mb-0" style="font-weight: normal; display: flex; align-items: center; margin-right: 166px;">
                <input
                  type="checkbox"
                  v-model="sendEmailChecked"
                  style="vertical-align: middle; margin-right: 6px;"
                />
                Do you want to send email
              </label>

              <button
                type="button"
                class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.payrollModel.hide()"
              >
                Cancel
              </button>
              <button
                type="button"
                class="btn btn-success btn-sm waves-effect waves-float waves-light"
                v-on:click="storeData(sendEmailChecked)"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </template>
    </b-modal>
  </section>
</template>
<script>
import MainLayout from "../../../Partials/MainLayout.vue";
import EducationModal from "./EducationModal.vue";
import TrainingModal from "./TrainingModal.vue";
import EmploymentModal from "./EmploymentModal.vue";
import LanguageModal from "./LanguageModal.vue";
import ReferenceModal from "./ReferenceModal.vue";
import PersonalInfoModal from "./PersonalInfoModal.vue";
import CropImageUpload from "vue-image-crop-upload/upload-2.vue";
import DocumentModal from "./DocumentModal.vue";
import Swal from "sweetalert2";
import moment from "moment";
import AddOrUpdateGradeStructure from "./AddOrUpdateGradeStructure.vue";
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import { ASYNC_SEARCH } from "@riophae/vue-treeselect";
import AppointmentLetterContent from "../AppointmentLetterContent.vue";
import PdfContent from "../PdfContent.vue";
import NocLetterContent from "../NocLetterContent.vue";
import ExperienceLetterContent from "../ExperienceLetterContent.vue";
import SalaryCertificateContent from "../SalaryCertificateContent.vue";
import SalaryStatementContent from "../SalaryStatementContent.vue";

export default {
  name: "JobApplicantDetails",
  metaInfo: {
    titleTemplate: "%s | Applicant Details",
  },
  props: [],
  components: {
    Treeselect,
    AddOrUpdateGradeStructure,
    MainLayout,
    EducationModal,
    TrainingModal,
    EmploymentModal,
    LanguageModal,
    ReferenceModal,
    PersonalInfoModal,
    CropImageUpload,
    DocumentModal,
    Treeselect,
    AppointmentLetterContent,
    PdfContent,
    NocLetterContent,
    ExperienceLetterContent,
    SalaryCertificateContent,
    SalaryStatementContent,
  },

  data() {
    return {
      showUploadComponent: false,
      jobId: {},
      employeeId: {},
      jobVacancyItem: {},
      emp: {},
      employeeItemInfo: '',
      emailTemplate: {},
      editTrainingItem: {},
      editEducationItem: {},
      editEmploymentItem: {},
      editWorkExperienceItem: {},
      editEmployeeHistoryItem: {},
      editAppointmentInfoItem: {},
      editLanguageItem: {},
      editReferenceItem: {},
      editDocumentItem: {},
      selected_weekends: [],
      empData: [],
      gradeStructureListData: [],
      payrollAlreadyUpdated: false,
      lastSelectedGradeId: null,
      ePay: [],
      supervisorList: [], 
      employeeOptions: [],
      supervisorForm: {
        hr_manager_id: null,
        line_manager_id: null,
      },
      office_weekends: [
        {
          day: "Saturday",
          name: "Sat",
        },
        {
          day: "Sunday",
          name: "Sun",
        },
        {
          day: "Monday",
          name: "Mon",
        },
        {
          day: "Tuesday",
          name: "Tue",
        },
        {
          day: "Wednesday",
          name: "Wed",
        },
        {
          day: "Thursday",
          name: "Thu",
        },
        {
          day: "Friday",
          name: "Fri",
        },
      ],
      file_icons: [
        {
          ext: ["png", "PNG", "jpg", "JPG", "jpeg", "JPEG"],
          icon: "fa fa-file-image-o",
        },
        { ext: ["zip", "ZIP", "rar", "RAR"], icon: "fa fa-file-archive-o" },
        { ext: ["pdf", "PDF"], icon: "fa fa-file-pdf-o" },
        { ext: ["doc", "DOC", "docx", "DOCX"], icon: "fa fa-file-word-o" },
        { ext: ["xls", "XLS", "xlsx", "XLSX"], icon: "fa fa-file-excel-o" },
      ],
      form: {
        bank_details: {
          id: "",
          account_name: "",
          account_number: "",
          bank_name: "",
          branch_name: "",
          other_details: "",
        },
        emp_histories: {
          employee_id: this.hash_id(this.$route.params.employee_id, false)[0],
          role_name: null,
          date: "",
          designation: null,
          
        },
        employee_salary_statement: {
          employee_id: this.hash_id(this.$route.params.employee_id, false)[0],
          start_date: "",
          end_date: "",
        },
        grade:{
            effective_date: null,
            grade_id: null,
            selected_payroll: 0
        },
        officeInfoForm: {
          employee_id: this.hash_id(this.$route.params.employee_id, false)[0],
          office_id: null,
        }
      },
      flatPickrConfigs: {
        // defaultDate: 'today',
        // altInput: true,
        maxDate: "today",
        dateFormat: "d m Y",
      },

        flatPickrConfigsd: {
        defaultDate: 'today',
        // altInput: true,
        maxDate: "today",
        dateFormat: "d m Y",
      },
      designations: [],
      grade: [],
      totalAmount: 0,
      totalAbsent:0,
      comData:null,
      payrollList: [],
      gradePayrollStatus: {}, 
      editingMode: false,  
      officeDropdownList:[],
      actions: [
        { id: "joined", label: "Joined" },
        { id: "promoted", label: "Promoted" },
        { id: "shifed", label: "Shifted" },
        { id: "resigned", label: "Resigned" },
      ],
    };
  },

  directives: {
    flatpickr: {
      bind(el, binding) {
        flatpickr(el, binding.value);
      },
    },
  },
  computed: {
    totalAmountEmployee: function(){
        let amount = 0;
        this.payrollList.forEach((item) =>{
            amount += parseInt(item.amount)
        })
        return amount;
    },
    photoUploadUrl: function () {
      return this.base_url + "/api/v1/client/ajax/upload_employee_photo";
    },
    headers: function () {
      var headers = {
        Authorization: "Bearer " + this.api_token,
        "Access-Control-Allow-Origin": "*",
        "App-Url": this.base_url ? this.base_url : "#",
        EmployeeId: this.emp ? this.emp.id : "",
      };
      return headers;
    },
  },
  // watch: {
  //   // Watch for changes in the selected grade ID
  //   "form.grade.grade_id"(newVal) {
  //       // if(newVal != this.form.grade.selected_payroll){
  //           this.grade_change(newVal);
  //       // }
  //   },
  // },
  watch: {
    "form.grade.grade_id"(newVal) {
      if (newVal === this.lastSelectedGradeId) return;
      this.lastSelectedGradeId = newVal;
      this.grade_change(newVal);
    },
  },
  methods: {
    async openSupervisorModal(row) {
      this.$refs.supervisorModal.show();
    },
    loadEmployeeOptions: async function (){
      const ref = this;
      const jq = ref.jq();
      try {
        const res = await jq.get(
          ref.apiUrl('api/v1/client/ajax/active_employee_list')
        );
        this.employeeOptions = res.data.employees.map(item => ({
          id: item.id,
          label: `${item.first_name} ${item.last_name}`,
        }))
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      }
    },
    saveSupervisors: async function (){
      const ref = this;
      const jq = ref.jq();

      try {
        const payload = {
          ...ref.supervisorForm,
          emp_id: ref.employeeId,
        };

        const res = await jq.post(
          ref.apiUrl('api/v1/client/ajax/store_employee_supervisors'),
          payload
        );

        Swal.fire({
            icon: 'success',
            title: res.msg,
            showConfirmButton: false,
            timer: 1500
        });

        ref.$refs.supervisorModal.hide();

        await ref.loadSupervisors();

      } catch(error){
        ref.alert(ref.err_msg(error),'error');
      }
    },
    loadSupervisors: async function () {
      const ref = this;
      const jq = ref.jq();
      try {
        const empId = ref.employeeId || (ref.emp && ref.emp.id);
        if (!empId) return;
        const params = { employee_id: empId };
        const res = await jq.get(
          ref.apiUrl('api/v1/client/ajax/get_employee_supervisors'),
          params
        );
        ref.supervisorList = res.data || [];

        // Pre-fill dropdowns so after reload HR & Line Manager are selected
        const hrRow = ref.supervisorList.find(
          (r) => r.supervisor_type === 'hr'
        );
        const lineRow = ref.supervisorList.find(
          (r) => r.supervisor_type === 'line-manager'
        );

        ref.supervisorForm.hr_manager_id = hrRow ? hrRow.supervisor_id : null;
        ref.supervisorForm.line_manager_id = lineRow ? lineRow.supervisor_id : null;
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      }
    },
    async openEditModal() {
      this.editingMode = true;
      const gradeId = this.form.grade.grade_id;
      if (gradeId) {
        if (this.payrollList && this.payrollList.length > 0) {
          let amount = 0;
          this.gradeStructureListData = this.payrollList.map((item) => {
            const amt = parseFloat(item.amount || 0);
            amount += amt;
            return {
              id: item.id,
              payroll_head_name: (item.payroll_head && item.payroll_head.name) || item.payroll_head_name || "",
              payroll_head_id: item.payroll_head_id || (item.payroll_head && item.payroll_head.id),
              cps_id: this.form.grade.grade_id,
              amount: item.amount,
            };
          });
          this.totalAmount = parseFloat(amount).toFixed(2);
        } else {
          try {
            const url = this.apiUrl("api/v1/client/ajax/update_employee_grade");
            const jq = this.jq();
            const res = await jq.post(url, {
              grade_id: gradeId,
              empId: this.employeeId,
            });
            let amount = 0;
            this.gradeStructureListData = (res.data.payroll_head_list || []).map((item) => {
              amount += parseFloat(item.amount || 0);
              //console.log('itemAdd', item);
              return {
                id: item.id,
                payroll_head_name: item.payroll_head_name,
                payroll_head_id: item.payroll_head_id,
                cps_id: item.cps_id,
                amount: item.amount,
              };
            });
            this.totalAmount = parseFloat(amount).toFixed(2);
          } catch (error) {
            this.alert(this.err_msg(error), "error");
            return;
          }
        }
      }
      this.$refs.payrollModel.show();
    },
    dateFormate(data){
      return moment(data).format('DD MMMM YYYY');
    },
    calculateTotal() {
      let amount = 0;
      for (let i = 0; i < this.gradeStructureListData.length; i++) {
        amount += parseFloat(this.gradeStructureListData[i].amount || 0);
      }
      this.totalAmount = parseFloat(amount).toFixed(2);
    },

    // storeData: async function () {
    //     let ref = this;
    //     let jq = ref.jq();
    //     try {
    //         let objs ={
    //             empId :this.form.emp_histories.employee_id,
    //             effective_date: this.form.grade.effective_date,
    //             params:this.gradeStructureListData
    //         }

    //         let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_grade_structure_data_employee'), objs);
            
    //         Swal.fire({
    //             icon: 'success',
    //             title: res.msg,
    //             showConfirmButton: false,
    //             timer: 1500
    //         });
    //         this.getApplicantById(this.form.emp_histories.employee_id);
    //         this.$refs.payrollModel.hide();
    //     } catch (err) {
    //         ref.alert(ref.err_msg(err), "error");
    //     }
    // },
    storeData: async function (sendEmailChecked) {
        let ref = this;
        let jq = ref.jq();
        try {
            let objs = {
              empId: this.form.emp_histories.employee_id,
              effective_date: this.form.grade.effective_date,
              params: this.gradeStructureListData,
              send_email: sendEmailChecked ? 1 : 0
            };
            let url = '';
            // 🔥 Main Logic
            if (this.editingMode) {
              url = ref.apiUrl('api/v1/client/ajax/update_grade_structure_data_employee');
            } else {
              url = ref.apiUrl('api/v1/client/ajax/store_grade_structure_data_employee');
            }

            let res = await jq.post(url, objs);

            Swal.fire({
                icon: 'success',
                title: res.msg,
                showConfirmButton: false,
                timer: 1500
            });

            // ✅ Important
            const currentGradeId = this.form.grade.grade_id;
            if (currentGradeId) {
              this.gradePayrollStatus[currentGradeId] = true;
              this.payrollAlreadyUpdated = true;
            } else {
              this.payrollAlreadyUpdated = true;
            }
            this.editingMode = false;
            this.lastSelectedGradeId = this.form.grade.grade_id;
            this.getApplicantById(this.form.emp_histories.employee_id);

            this.$refs.payrollModel.hide();

        } catch (err) {
            ref.alert(ref.err_msg(err), "error");
        }
    },

    grade_change: async function (value) {
      if (!value) return;
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update_employee_grade");
      let jq = ref.jq();
      let obj = {
        grade_id: value,
        empId: this.employeeId,
      };
      try {
        let res = await jq.post(url, obj);

        let amount = 0;
        this.gradeStructureListData = (res.data.payroll_head_list || []).map((item) => {
          amount += parseFloat(item.amount || 0);
          return {
            id: item.id,
            payroll_head_name: item.payroll_head_name,
            payroll_head_id: item.payroll_head_id,
            cps_id: item.cps_id,
            amount: item.amount,
          };
        });
        this.totalAmount = parseFloat(amount).toFixed(2);

        // Track payroll status per grade
        this.gradePayrollStatus[value] = !!res.data.payroll_exists;

        if (res.data.payroll_exists) {
          // Payroll already exists for this grade -> show Edit button, do not open modal automatically
          this.payrollAlreadyUpdated = true;
          this.editingMode = false;
        } else {
          // No payroll yet for this grade -> hide Edit button and open modal to create
          this.payrollAlreadyUpdated = false;
          this.editingMode = false;
          this.$refs.payrollModel.show();
        }
        await this.getApplicantById(this.employeeId);
      } catch (error) {}
    },
   downloadAppointmentLetter: async function (item) {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl('api/v1/client/ajax/emp_appointment_letter_download');
      try {
        let res = await jq.get(url, { emp_id: item.id });
        this.employeeItemInfo = item;
        
        this.$nextTick(() => {
          if (this.$refs.employeeAppointmentLetterPdf) {
            this.$refs.employeeAppointmentLetterPdf.generatePdf();
          } else {
            console.error("employeeAppointmentLetterPdf is not available.");
          }
        });
      } catch (error) {
        this.alert(ref.err_msg(error), 'error');
      }
    },
   downloadNocLetterContent: async function (item) {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl('api/v1/client/ajax/emp_noc_letter_download');
      try {
        let res = await jq.get(url, { emp_id: item.id });
        this.employeeItemInfo = item;
        
        this.$nextTick(() => {
          if (this.$refs.employeeNocLetterPdf) {
            this.$refs.employeeNocLetterPdf.generatePdf();
          } else {
            console.error("employeeNocLetterPdf is not available.");
          }
        });
      } catch (error) {
        this.alert(ref.err_msg(error), 'error');
      }
    },
   downloadExperienceLetter: async function (item) {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl('api/v1/client/ajax/emp_experience_letter_download');
      try {
        let res = await jq.get(url, { emp_id: item.id });
        this.employeeItemInfo = item;
        this.emailTemplate = res.data.email_template;
        
        this.$nextTick(() => {
          if (this.$refs.employeeExperienceLetterPdf) {
            this.$refs.employeeExperienceLetterPdf.generatePdf();
          } else {
            console.error("employeeExperienceLetterPdf is not available.");
          }
        });
      } catch (error) {
        this.alert(ref.err_msg(error), 'error');
      }
    },
   downloadSalaryCertificate: async function (item) {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl('api/v1/client/ajax/emp_salary_certificate_download');
      try {
        let res = await jq.get(url, { emp_id: item.id });
        this.employeeItemInfo = item;
        
        this.$nextTick(() => {
          if (this.$refs.employeeSalaryCertificatePdf) {
            this.$refs.employeeSalaryCertificatePdf.generatePdf();
          } else {
            console.error("employeeSalaryCertificatePdf is not available.");
          }
        });
      } catch (error) {
        this.alert(ref.err_msg(error), 'error');
      }
    },
   downloadSalaryStatement: async function (item) {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl('api/v1/client/ajax/emp_salary_statement_download');
      try {
        let res = await jq.get(url, { emp_id: item.id });
        this.employeeItemInfo = item;
        
        this.$nextTick(() => {
          if (this.$refs.employeeSalaryStatementPdf) {
            this.$refs.employeeSalaryStatementPdf.generatePdf();
          } else {
            console.error("employeeSalaryStatementPdf is not available.");
          }
        });
      } catch (error) {
        this.alert(ref.err_msg(error), 'error');
      }
    },
  
    select_weekends: async function (item, event) {
      if (event.target.checked) {
        if (
          !this.selected_weekends.some((weekend) => weekend.day === item.day)
        ) {
          this.selected_weekends.push({ day: item.day });
        }
      } else {
        this.selected_weekends.map((ele) => {
          if (ele.day === item.day) {
            const index = this.selected_weekends.indexOf(ele);
            this.selected_weekends.splice(index, 1);
          }
        });
      }

      console.log("select", this.selected_weekends);
    },

    updateWeekendDays: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update_employee_weekends");
      let jq = ref.jq();
      let obj = {
        weekends: this.selected_weekends,
        empId: this.employeeId,
      };
      try {
        let res = await jq.post(url, obj);
        this.getApplicantById(this.employeeId);
        Swal.fire({
            icon: 'success',
            title: res.msg,
            showConfirmButton: false,
            timer: 1500
        });
      } catch (error) {}
    },

    get_designation_init_data: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/designation_init_data");
      let jq = ref.jq();
      try {
        let res = await jq.get(url);
        this.designations = res.data.designation_list.map((item) => {
          return {
            id: item.id,
            label: item.name,
          };
        });
      } catch (error) {}
    },
    toggleUploadButton() {
      this.showUploadComponent = !this.showUploadComponent;
    },
    cropSuccess(imgDataUrl, field) {
      this.imgDataUrl = imgDataUrl;
      //console.log("field: " + field);
    },
    cropUploadSuccess(jsonData, field) {
      // console.log(jsonData);
      // this.form.lead.profile_photo = jsonData.data.logo_url
      // console.log('jsonData.data.success', jsonData.data.success)
      if (jsonData.data.success) {
        this.toggleUploadButton();
        this.getApplicantById(this.employeeId);
      }
      console.log("field: " + field);
    },
    cropUploadFail(status, field) {
      console.log(status);
      console.log("field: " + field);
    },
    personalInfoModalToggle() {
      this.$refs.personalInfoModal.toggle();
    },
    showEducationModalToggle(item = null) {
      if (item) {
        this.editEducationItem = item;
        this.editEducationItem.file = null;
      } else {
        this.editEducationItem = {
          institute_country_id: null,
          course_level_id: null,
          course_name: null,
          edu_group_or_concentration: "",
          institute_name: "",
          is_foreign_institute: null,
          result_type_id: null,
          marks: null,
          grade: null,
          grade_scale: null,
          year_of_passing: null,
          duration: null,
          file: null,
        };
      }
      this.educationModalToggle();
    },
    educationModalToggle() {
      this.$refs.educationModal.toggle();
    },
    showTrainingModalToggle(item = null) {
      if (item) {
        this.editTrainingItem = item;
        this.editTrainingItem.file = null;
      } else {
        this.editTrainingItem = {
          training_title: "",
          country_id: null,
          description: "",
          training_year: "",
          institute: "",
          duration: "",
          location: "",
          file: null,
        };
      }
      this.trainingModalToggle();
    },
    trainingModalToggle() {
      this.$refs.trainingModal.toggle();
    },
    showWorkExperienceModalToggle(item = null) {
      if (item) {
        this.editWorkExperienceItem = item;
        this.editWorkExperienceItem.file = null;
      } else {
        this.editWorkExperienceItem = {
          employee_id: "",
          organization_name: "",
          designation: "",
          is_foreign: 0,
          country_id: 50,
          still_working: 0,
          start_date: null,
          end_date: null,
          location: "",
          responsibility: "",
          file: null,
        };
      }
      this.workExperienceModalToggle();
    },
    workExperienceModalToggle() {
      this.$refs.workExperienceModal.toggle();
    },
    showLanguageModalToggle(item = null) {
      if (item) {
        this.editLanguageItem = item;
      } else {
        this.editLanguageItem = {
          language: "",
          reading: null,
          writing: null,
          speaking: null,
        };
      }

      this.languageModalToggle();
    },
    languageModalToggle() {
      this.$refs.languageModal.toggle();
    },
    showReferenceModalToggle(item = null) {
      if (item) {
        this.editReferenceItem = item;
        this.editReferenceItem.file = null;
      } else {
        this.editReferenceItem = {
          name: "",
          designation: "",
          organization: "",
          relation: "",
          email: "",
          phone: "",
          phone_country_id: 50,
          address: "",
        };
      }
      this.referenceModalToggle();
    },
    referenceModalToggle() {
      this.$refs.referenceModal.toggle();
    },
    showDocumentModalToggle(item = null) {
      if (item) {
        this.editDocumentItem = item;
        this.editDocumentItem.file = null;
      } else {
        this.editDocumentItem = {
          document_type_id: null,
          file: null,
        };
      }
      this.documentModalToggle();
    },
    documentModalToggle() {
      this.$refs.documentModal.toggle();
    },
    getApplicantData($evant) {
      this.getApplicantById(this.employeeId);
    },
    getApplicantById: async function (employee_id) {
      const ref = this;
      const jq = ref.jq();

      try {
        this.wait_me(".wait_me_list");
        const params = { employee_id: employee_id };
        const res = await jq.get(
          ref.apiUrl("api/v1/client/ajax/get_employee_by_id"),
          params
        );
        this.emp = res.data.employee;
        this.ePay = res.data.ePay;
        this.empData = res.data.empData
        this.comData = res.data.company;
        this.totalAbsent = res.data.absent

        this.payrollList = res.data.payrollList || [];

        if (res.data.employee.grade_id) {
          const currentGradeId = res.data.employee.grade_id;
          this.lastSelectedGradeId = currentGradeId;
          this.form.grade.grade_id = currentGradeId;
          this.form.grade.selected_payroll = res.data.grade.filter((item) => {
            return item.id == currentGradeId;
          })[0].name;

          // Always sync payroll status for current grade from latest payroll list
          this.gradePayrollStatus[currentGradeId] = this.payrollList.length > 0;
          this.payrollAlreadyUpdated = this.gradePayrollStatus[currentGradeId];
        } else {
          this.payrollAlreadyUpdated = false;
        }
        this.grade = res.data.grade.map((item) => {
          return {
            id: item.id,
            label: item.name,
          };
        });

        this.office_weekends.forEach((item) => {
          this.emp.weekends.forEach((ele) => {
            if (item.day === ele) {
              this.selected_weekends.push({
                day: ele,
                name: ele,
              });
              document.getElementById("weekends" + item.day).checked = true;
            }
          });
        });
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        this.wait_me(".wait_me_list", "hide");
      }
    },
    deleteAttachment: async function (item) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-success",
          cancelButton: "btn btn-danger",
        },
        buttonsStyling: false,
      });

      swalWithBootstrapButtons
        .fire({
          title: "Are you sure to delete?",
          // text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes",
          cancelButtonText: "No",
          reverseButtons: true,
          customClass: {
            confirmButton: "btn btn-success ml-3",
            cancelButton: "btn btn-danger",
          },
        })
        .then((result) => {
          if (result.isConfirmed) {
            this.deleteAttachmentConfirmed(item);
          }
        });
    },
    deleteAttachmentConfirmed: async function (attachment) {
      let ref = this;
      let url = ref.apiUrl(
        "api/v1/client/ajax/delete_aws_media_document_by_id"
      );
      let jq = ref.jq();

      try {
        this.wait_me(".wait_me_document_section");
        let res = await jq.post(url, attachment);
        ref.alert(res.msg);
        this.getApplicantById(this.employeeId);
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        this.wait_me(".wait_me_document_section", "hide");
      }
    },
    file_icon_class: function (extension) {
      let icon = this.file_icons.find((row) => {
        return row.ext.includes(extension);
      });

      if (icon) {
        return icon.icon;
      } else return "fa fa-file-text-o";
    },
    delete_reference: function (reference) {
      const swal = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-success",
          cancelButton: "btn btn-danger",
        },
        buttonsStyling: false,
      });

      swal
        .fire({
          title: "Are you sure to delete this reference?",
          // text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes",
          cancelButtonText: "No",
          reverseButtons: true,
          customClass: {
            confirmButton: "btn btn-success ml-3",
            cancelButton: "btn btn-danger",
          },
        })
        .then((result) => {
          if (result.isConfirmed) {
            this.confirm_delete_reference(reference);
          }
        });
    },
    confirm_delete_reference: async function (reference) {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/delete_emp_reference");

      ref.wait_me(".card-references");

      try {
        let res = await jq.post(url, {
          reference_id: reference.id,
        });

        ref.alert(res.msg);
        ref.getApplicantById(reference.employee_id);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".card-references", "hide");
      }
    },
    reset_bank_details_form: function () {
      let bd = this.form.bank_details;
      bd.emp_id = this.emp.id;
      bd.id = "";
      bd.account_name = "";
      bd.account_number = "";
      bd.bank_name = "";
      bd.branch_name = "";
      bd.other_details = "";
    },
    show_add_edit_bank_form: function () {
      this.reset_bank_details_form();
      this.$refs.add_edit_bank_details_modal.show();
    },
    add_edit_bank_details: async function () {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/add_edit_emp_bank_details");

      let form_data = ref.form.bank_details;

      ref.wait_me(".add-edit-bank-details");

      try {
        let res = await jq.post(url, form_data);
        ref.alert(res.msg);
        ref.$refs.add_edit_bank_details_modal.hide();

        ref.getApplicantById(form_data.emp_id);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".add-edit-bank-details", "hide");
      }
    },
    edit_emp_bank_details: function (bd) {
      let bd_form = this.form.bank_details;

      bd_form.id = bd.id;
      bd_form.emp_id = bd.emp_id;
      bd_form.account_name = bd.account_name;
      bd_form.account_number = bd.account_number;
      bd_form.account_number = bd.account_number;
      bd_form.bank_name = bd.bank_name;
      bd_form.branch_name = bd.branch_name;
      bd_form.other_details = bd.other_details;

      this.$refs.add_edit_bank_details_modal.show();
    },
    delete_emp_bank_details: async function (item) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-success",
          cancelButton: "btn btn-danger",
        },
        buttonsStyling: false,
      });

      swalWithBootstrapButtons
        .fire({
          title: "Are you sure to delete?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes",
          cancelButtonText: "No",
          reverseButtons: true,
          customClass: {
            confirmButton: "btn btn-success ml-3",
            cancelButton: "btn btn-danger",
          },
        })
        .then((result) => {
          if (result.isConfirmed) {
            this.confirm_delete_emp_bank_details(item);
          }
        });
    },
    confirm_delete_emp_bank_details: async function (item) {
      let ref = this;
      let jq = ref.jq();

      try {
        let qstr = { id: item.id };
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/delete_emp_bank_details"),
          qstr
        );
        ref.alert(res.msg);
        ref.getApplicantById(item.emp_id);
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    present_and_permanent_address_is_same: function () {
      let ref = this;
      let present_addr_id = ref.cn(ref, "emp.present_address_id", null);
      let permanent_addr_id = ref.cn(ref, "emp.permanent_address_id", null);
      return present_addr_id == permanent_addr_id;
    },
    showEmployeeHistoryModalToggle(item = null) {
      if (item) {
        this.editEmployeeHistoryItem = item;
        this.form.emp_histories.id = item.id;
        this.form.emp_histories.role_name = item.role_name;
        this.form.emp_histories.designation_id = item.designation_id;
        this.form.emp_histories.date = this.dDate(item.date);
      } else {
        this.editEmployeeHistoryItem = {};
        let eh = this.form.emp_histories;
        eh.employee_id = this.hash_id(this.$route.params.employee_id, false)[0];
        eh.role_name = null;
        let data = moment().format("DD MMM YYYY");
        eh.date = data;
        eh.designation = null;
      }
      this.$refs.employee_history.toggle();
    },
    showAppointmentInfoModalToggle(item = null) {
      if (item) {
        this.editAppointmentInfoItem = item;
        this.form.officeInfoForm.id = item.id;
        this.form.officeInfoForm.office_id = item.office_id;
      } else {
        this.editAppointmentInfoItem = null;
        this.form.officeInfoForm.office_id = null;
      }
      this.$refs.appointment_info_history.toggle();
    },
    showEmployeeSalaryStatementModalToggle(item = null) {
      this.$refs.employee_salary_statement.toggle();
    },
    search_employee_salary_statement: async function () {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/search_emp_salary_statement");
      let form_data = ref.form.employee_salary_statement;
      ref.wait_me(".search-employee-salary-statement");

      try {
        let res = await jq.post(url, form_data);
        ref.alert(res.msg);
        ref.$refs.employee_salary_statement.hide();
        ref.ePay = res.data.ePay;
        ref.downloadSalaryStatement(res.data.employee);
        ref.getApplicantById(form_data.employee_id);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".search-employee-salary-statement", "hide");
      }
    },
    add_edit_employee_history: async function () {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/add_edit_emp_history");
      let form_data = ref.form.emp_histories;
      ref.wait_me(".add-edit-emp-history");

      try {
        let res = await jq.post(url, form_data);
        ref.alert(res.msg);
        ref.$refs.employee_history.hide();

        ref.getApplicantById(form_data.employee_id);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".add-edit-emp-history", "hide");
      }
    },
    add_edit_office_history: async function () {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/add_or_update_employee_office");
      // ✅ always use emp.id
      let employee_id = (ref.emp && ref.emp.id) ? ref.emp.id : null;
      let office_id = ref.form.officeInfoForm.office_id || null;
      if (!employee_id) {
        return ref.alert("Employee ID not found.", "error");
      }
      if (!office_id) {
        return ref.alert("Office is required.", "error");
      }
      ref.wait_me(".add-edit-emp-history");
      try {
        let res = await jq.post(url, {
          employee_id: employee_id,
          office_id: office_id,
        });
        ref.alert(res.msg);
        // ✅ hide correct modal
        ref.$refs.appointment_info_history.hide();
        // ✅ refresh
        ref.getApplicantById(employee_id);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".add-edit-emp-history", "hide");
      }
    },
    formatDate(inputDate) {
      const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
      const dateParts = inputDate.split("-");
      const month = months[parseInt(dateParts[1], 10) - 1];
      const day = parseInt(dateParts[2], 10);
      const year = parseInt(dateParts[0], 10);
      return `${month} ${day}, ${year}`;
    },
    getInitialData: async function () {
      let ref = this;
      let jq = ref.jq();
      try {
        let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_office_list_company_wise'));
        this.officeList = res.data.data
        if (res.data.data && res.data.data.length) {
          this.officeDropdownList = res.data.data.map(item => {
            return {
              id: item.id,
              label: item.name,
            }
          })
        }
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      }
    }
  },
  created: function () {
    this.setup_urls();
    if (!this.$route.params.employee_id) {
      this.$router.push(`/hr/emp/list`);
    } else {
      const employee_id = this.hash_id(
        this.$route.params.employee_id,
        false
      )[0];

      if (!employee_id) {
        this.$router.push(`/hr/emp/list`);
      }
    }
    this.form.grade.effective_date = moment().format('DD MM YYYY');

  },
  mounted: function () {
    this.get_designation_init_data();
    this.getInitialData();
    if (this.$route.params.employee_id) {
      this.employeeId = this.hash_id(this.$route.params.employee_id, false)[0];
      this.getApplicantById(this.employeeId);
      this.loadSupervisors();
      this.loadEmployeeOptions();
    }
    // this.form.emp_histories.date = moment().format("d.m.Y");
    // console.log(this.form.emp_histories.date);
  },
};
</script>

<style scoped>
.applicant_details table th {
  /* height: 10px !important; */
  padding: 5px !important;
}

.applicant_details table td {
  /* height: 10px !important; */
  padding: 5px !important;
}
.profile_pic {
  position: relative;
  width: 130px;
  height: 130px;
  margin: 0 auto;
}

.profile_pic img {
  width: 130px;
  height: 130px;
  border: 2px solid #000000;
  border-radius: 100%;
}

.profile_pic i {
  position: absolute;
  border-radius: 50%;
  background: #e7e7e7;
  color: black;
  right: 10px;
  bottom: 0;
  padding: 6px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid silver;
}
.profile_pic i:hover {
  color: #ff7f00 !important;
  transition: all 1s cubic-bezier(0.19, 1, 0.22, 1) 0s;
  border: 1px solid #ff7f00;
}
.supervisor-type-badge {
  display: inline-block;
  padding: 2px 8px;
  font-size: 11px;
  border-radius: 12px;
  color: #fff;
  background-color: #4b77be;
  vertical-align: middle;
  margin-right: 6px;
  text-transform: capitalize;
}
.supervisor-type-badge.hr-manager {
  background-color: #007bff;
}
.supervisor-type-badge.line-manager {
  background-color: #28a745;
}
</style>
