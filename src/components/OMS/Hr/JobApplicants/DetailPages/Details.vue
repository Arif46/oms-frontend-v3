<template>
    <section class="wait_me_list">
        <main-layout>

            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary">
                    <router-link to="/hr/recruitments/jobs">Job Vacancy</router-link> <i
                        class='bx bx-chevron-right'></i>
                </span>
                <span class="text-primary">
                    <router-link to="/hr/recruitments/jobs">{{ cn(jobVacancyItem, 'job_title') }}</router-link> <i
                        class='bx bx-chevron-right'></i>
                </span>
                <span class="text-primary">
                    <router-link :to="`/hr/job-applicants/${$route.params.job_id}`">Applicant List</router-link> <i
                        class='bx bx-chevron-right'></i>
                </span>
                <span class="text-dark">Applicant Details</span>
            </div>

            <div class="row g-4">
                 <!--Start Personal Information -->
                <div class="col-xl-4 col-lg-6 col-md-6">
                    <div class="card mb-4">
                        <div class="card-body">
                            <h4 class="text-center text-info">Personal Information</h4>
                            <div class="card-action-element btn-pinned">
                                <i class="bx bx-edit hand text-primary-link" @click="personalInfoModalToggle()"></i>
                            </div>
                            <div class="mx-auto mb-3 text-center">
                                <div class="profile_pic">
                                    <img :src="jobApplicantInfo.avatar_url" alt="Avatar Image" class="">
                                    <!-- <img :src="jobApplicantInfo.avatar_url" alt="Avatar Image" class="rounded-circle w-px-100 "> -->
                                    <i class="fa fa-camera" @click="toggleUploadButton"></i>
                                </div>
                                
                                <crop-image-upload field="avatar"
                                    @crop-success="cropSuccess"
                                    @crop-upload-success="cropUploadSuccess"
                                    @crop-upload-fail="cropUploadFail"
                                    v-model="showUploadComponent"
                                    :width="200"
                                    :height="200"
                                    :url="photoUploadUrl"
                                    :headers="headers"
                                    langType="en"
                                    img-format="png">
                                </crop-image-upload>
                            </div>
                            <small class="text-muted text-uppercase">About</small>
                            <ul class="list-unstyled mb-4 mt-3">
                                <li class="d-flex align-items-center mb-3 text-success" v-if="jobApplicantInfo.last_name">
                                    <i class="bx bx-user"></i>
                                    <span class="fw-semibold mx-2">Full Name:</span> <span v-html="`${jobApplicantInfo.first_name} ${jobApplicantInfo.last_name}`"></span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.email">
                                    <i class="bx bx-envelope"></i>
                                    <span class="fw-semibold mx-2">Email:</span> <span v-html="jobApplicantInfo.email"></span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.dob">
                                    <i class='bx bx-calendar'></i>
                                    <span class="fw-semibold mx-2">Date Of Birth:</span> <span v-html="dDate(jobApplicantInfo.dob)"></span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.gender">
                                    <i class="fa fa-genderless" aria-hidden="true"></i>
                                    <span class="fw-semibold mx-2">Gender:</span> <span v-html="jobApplicantInfo.gender"></span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.religion">
                                    <i class='bx bx-moon'></i>
                                    <span class="fw-semibold mx-2">Religion:</span> <span v-html="jobApplicantInfo.religion"></span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.nid">
                                    <i class='bx bxs-id-card' ></i>
                                    <span class="fw-semibold mx-2">NID Number:</span> <span v-html="jobApplicantInfo.nid"></span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.nationality">
                                    <i class="bx bx-flag"></i>
                                    <span class="fw-semibold mx-2">Nationality: </span>
                                    <img :src="jobApplicantInfo.nationality.flag_url" width="35" height="35" class="rounded-circle"/>
                                    <span class="ms-2" v-html="jobApplicantInfo.nationality.name"></span>
                                </li>
                                <!-- <li class="d-flex align-items-center mb-3">
                                    <i class="bx bx-detail"></i>
                                    <span class="fw-semibold mx-2">Languages:</span> <span>English</span>
                                </li> -->
                            </ul>

                            <small class="text-muted text-uppercase">Contacts</small>
                            <ul class="list-unstyled mb-4 mt-3">
                                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.primary_phone">
                                    <i class="bx bx-phone"></i>
                                    <span class="fw-semibold mx-2">Primary Phone: </span>
                                    <span>
                                        {{ jobApplicantInfo.pp_country ? jobApplicantInfo.pp_country.calling_code : '' }}
                                        {{ jobApplicantInfo.primary_phone }}
                                    </span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.secondary_phone">
                                    <i class="bx bx-phone"></i>
                                    <span class="fw-semibold mx-2">Secondary Phone: </span>
                                    <span>
                                        {{ jobApplicantInfo.sp_country ? jobApplicantInfo.sp_country.calling_code : '' }}
                                        {{ jobApplicantInfo.secondary_phone }}
                                    </span>
                                </li>
                            </ul>
                            
                            <small class="text-muted text-uppercase" v-if="jobApplicantInfo.present_address">Present Address</small>
                            <ul class="list-unstyled mb-4 mt-2" v-if="jobApplicantInfo.present_address">
                                <li class="d-flex align-items-center mb-3">
                                    <i class="fa-solid fa-location-dot mr-2 text-danger"></i>
                                    <span>
                                        {{ jobApplicantInfo.present_address.address ? `${jobApplicantInfo.present_address.address}, ` : '' }}
                                        {{ jobApplicantInfo.present_address.area ? `${jobApplicantInfo.present_address.area.name}, ` : '' }}
                                        {{ jobApplicantInfo.present_address.postal_code ? `${jobApplicantInfo.present_address.postal_code}, ` : '' }}
                                        {{ jobApplicantInfo.present_address.district ? `${jobApplicantInfo.present_address.district.name}, ` : '' }}
                                        {{ jobApplicantInfo.present_address.state ? `${jobApplicantInfo.present_address.state.name}, ` : '' }}
                                        {{ jobApplicantInfo.present_address.country ? `${jobApplicantInfo.present_address.country.name}.` : '' }}
                                    </span>
                                </li>
                            </ul>
                            
                            <small class="text-muted text-uppercase" v-if="jobApplicantInfo.permanent_address">Permanent Address</small>
                            <ul class="list-unstyled mb-4 mt-2" v-if="jobApplicantInfo.permanent_address">
                                <li class="d-flex align-items-center mb-3">
                                    <i class="fa-solid fa-location-dot mr-2 text-danger"></i>
                                    <span>
                                        {{ jobApplicantInfo.permanent_address.address ? `${jobApplicantInfo.permanent_address.address}, ` : '' }}
                                        {{ jobApplicantInfo.permanent_address.area ? `${jobApplicantInfo.permanent_address.area.name}, ` : '' }}
                                        {{ jobApplicantInfo.permanent_address.postal_code ? `${jobApplicantInfo.permanent_address.postal_code}, ` : '' }}
                                        {{ jobApplicantInfo.permanent_address.district ? `${jobApplicantInfo.permanent_address.district.name}, ` : '' }}
                                        {{ jobApplicantInfo.permanent_address.state ? `${jobApplicantInfo.permanent_address.state.name}, ` : '' }}
                                        {{ jobApplicantInfo.permanent_address.country ? `${jobApplicantInfo.permanent_address.country.name}.` : '' }}
                                    </span>
                                </li>
                            </ul>

                        </div>
                    </div>
                </div>
                 <!--Start Personal Information -->

                <div class="col-xl-8 col-lg-7 col-md-7">
                    <!--Start  Education -->
                    <div class="card card-action mb-4">
                        <div class="card-header align-items-center">
                            <h5 class="card-action-title mb-0">
                                <i class='bx bxs-graduation bx-sm me-2'></i>Education
                            </h5>
                            <div class="card-action-element btn-pinned">
                                <button class="btn btn-label-secondary btn-sm" @click="showEducationModalToggle()"><i class='bx bx-plus-circle'></i> Add Education</button>
                            </div>
                        </div>
                        <div class="card-body" v-if="jobApplicantInfo.employee_educations && jobApplicantInfo.employee_educations.length">
                            <ul class="timeline ms-2">
                                <li class="timeline-item timeline-item-transparent" v-for="(education, eduIndex) in jobApplicantInfo.employee_educations" :key="eduIndex">
                                    <span class="timeline-point timeline-point-success"></span>
                                    <div class="timeline-event">
                                        <div class="timeline-header">
                                            <h6 class="mb-0" v-html="education.course_level ? education.course_level.name : ''"></h6>
                                            <div class="text-center">
                                                <div class="avatar avatar-sm flex-shrink-0">
                                                    <span class="avatar-initial rounded-circle bg-label-success">
                                                        <span v-html="education.duration"></span>
                                                    </span>
                                                </div>
                                                <div class="text-success">{{ education.duration > 1 ? 'Years' : 'Year' }}</div>
                                            </div>
                                            <i class="bx bx-edit hand text-primary-link" @click="showEducationModalToggle(education)"></i>
                                        </div>
                                        <div class="text-primary">
                                            <span class="fw-semibold mx-2">Institute: </span>
                                            <span v-html="education.institute_name"></span>
                                        </div>
                                        <div>
                                            <span class="fw-semibold mx-2">Group Or Course Title: </span>
                                            <span v-html="education.edu_group_or_concentration"></span>
                                        </div>
                                        <div>
                                            <span class="fw-semibold mx-2">Passing Year: </span>
                                            <span v-html="education.year_of_passing"></span>
                                        </div>
                                        <div>
                                            <span class="fw-semibold mx-2">{{ education.result_type ? education.result_type.name : '' }}: </span>
                                            <span v-if="education.result_type && education.result_type.name === 'Grade'" v-html="`${education.grade} out of ${education.grade_scale}`"></span>
                                            <span v-else v-html="`${education.marks}`"></span>
                                        </div>
                                        <div v-if="education.institute_country" class="text-info">
                                            <span class="fw-semibold mx-2">Foreign Institute Country: </span>
                                            <span v-html="education.institute_country.name"></span>
                                        </div>
                                        <div v-if="education.document">
                                            <span class="fw-semibold mx-2">Certificate: </span>
                                            <a :href="education.document.document_url" download="download" target="_blank">{{ education.document.original_name }}</a>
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
                                <i class='bx bxs-institution bx-sm me-2'></i>Training
                            </h5>
                            <div class="card-action-element btn-pinned">
                                <button class="btn btn-label-secondary btn-sm" @click="showTrainingModalToggle()"><i class='bx bx-plus-circle'></i> Add Training</button>
                            </div>
                        </div>
                        <div class="card-body" v-if="jobApplicantInfo.employee_trainings && jobApplicantInfo.employee_trainings.length">
                            <ul class="timeline ms-2">
                                <li class="timeline-item timeline-item-transparent" v-for="(training, eduIndex) in jobApplicantInfo.employee_trainings" :key="eduIndex">
                                    <span class="timeline-point timeline-point-info"></span>
                                    <div class="timeline-event">
                                        <div class="timeline-header mb-2">
                                            <h6 class="mb-0" v-if="training.training_title" v-html="training.training_title"></h6><div class="text-center">
                                            <i class="bx bx-edit hand text-primary-link" @click="showTrainingModalToggle(training)"></i>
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
                                            <a :href="training.document.document_url" download="download" target="_blank">{{ training.document.original_name }}</a>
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
                                <button class="btn btn-label-secondary btn-sm" @click="showWorkExperienceModalToggle()"><i class='bx bx-plus-circle'></i> Add Work Experience</button>
                            </div>
                        </div>
                        <div class="card-body" v-if="jobApplicantInfo.employments && jobApplicantInfo.employments.length">
                            <ul class="timeline ms-2">
                                <li class="timeline-item timeline-item-transparent" v-for="(employeement, eduIndex) in jobApplicantInfo.employments" :key="eduIndex">
                                    <span class="timeline-point timeline-point-info"></span>
                                    <div class="timeline-event">
                                        <div class="timeline-header">
                                            <h6 class="mb-0 text-primary" v-if="employeement.organization_name" v-html="employeement.organization_name"></h6>
                                            <i class="bx bx-edit hand text-primary-link" @click="showWorkExperienceModalToggle(employeement)"></i>
                                        </div>
                                        <div v-if="employeement.designation">
                                            <span class="fw-semibold mx-2">Designation: </span>
                                            <span v-html="employeement.designation"></span>
                                        </div>
                                        <div v-if="employeement.start_date">
                                            <span class="fw-semibold mx-2">Job Duration: </span>
                                            <span v-if="employeement.start_date" v-html="dDate(employeement.start_date)"></span>
                                            <span> - </span>
                                            <span v-if="employeement.start_date && employeement.still_working" v-html="'Still Working'"></span>
                                            <span v-else v-html="dDate(employeement.end_date)"></span>

                                            <span v-if="employeement.start_date && employeement.still_working">
                                                ({{ ageFullCount(employeement.start_date) }})
                                            </span>
                                            <span v-if="employeement.start_date && employeement.end_date && !employeement.still_working">
                                                ({{ ageFullCount(employeement.start_date, employeement.end_date) }})
                                            </span>
                                        </div>
                                        <div v-if="employeement.country">
                                            <span class="fw-semibold mx-2">Foreign Organization Country: </span>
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
                                            <a :href="employeement.document.document_url" download="download" target="_blank">{{ employeement.document.original_name }}</a>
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
                                <button class="btn btn-label-secondary btn-sm" @click="showLanguageModalToggle()"><i class='bx bx-plus-circle'></i> Add Language Proficiency</button>
                            </div>
                        </div>
                        <div class="table-responsive text-nowrap" v-if="jobApplicantInfo.language_proficiencies && jobApplicantInfo.language_proficiencies.length">
                            <table class="table">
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
                                    <tr v-for="(language_prof, langIndex) in jobApplicantInfo.language_proficiencies" :key="langIndex">
                                        <td><strong v-html="language_prof.language"></strong></td>
                                        <td><span v-if="language_prof.reading_info" v-html="language_prof.reading_info.name"></span></td>
                                        <td><span v-if="language_prof.writing_info" v-html="language_prof.writing_info.name"></span></td>
                                        <td><span v-if="language_prof.speaking_info" v-html="language_prof.speaking_info.name"></span></td>
                                        <td class="text-center">
                                            <i class="bx bx-edit hand text-primary-link" @click="showLanguageModalToggle(language_prof)"></i>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <!--End Language Proficiency -->
                    
                    <!--Start Reference -->
                    <div class="card card-action mb-4">
                        <div class="card-header align-items-center">
                            <h5 class="card-action-title mb-0">
                                <!-- <i class="fa fa-connectdevelop me-2"></i>Reference -->
                                <i class='bx bx-border-all bx-sm me-2'></i>Reference
                            </h5>
                            <div class="card-action-element btn-pinned">
                                <button class="btn btn-label-secondary btn-sm" @click="showReferenceModalToggle()"><i class='bx bx-plus-circle'></i> Add Reference</button>
                            </div>
                        </div>
                        <table class="table" v-if="jobApplicantInfo.references && jobApplicantInfo.references.length">
                            <thead class="table-light">
                                <tr>
                                    <th>Person Info</th>
                                    <th>Organization</th>
                                    <th>Designation</th>
                                    <th>Relation</th>
                                    <th class="text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody class="table-border-bottom-0">
                                <tr v-for="(reference, refIndex) in jobApplicantInfo.references" :key="refIndex">
                                    <td>
                                        <span class="text-bold-500" v-if="reference.name" v-html="reference.name"></span><br/>
                                        <span v-if="reference.email" v-html="reference.email"></span><br/>
                                        <span v-if="reference.phone">
                                        {{ `${reference.country ? reference.country.calling_code : ''}${reference.phone}` }}
                                        </span>
                                    </td>
                                    <td>
                                        <span class="text-bold-500" v-if="reference.organization" v-html="reference.organization"></span><br/>
                                        <span v-if="reference.address" v-html="reference.address"></span><br/>
                                    </td>
                                    <td><span v-if="reference.designation" v-html="reference.designation"></span></td>
                                    <td><span v-if="reference.relation" v-html="reference.relation"></span></td>
                                    <td class="text-center">
                                        <i class="bx bx-edit hand text-primary-link" @click="showReferenceModalToggle(reference)"></i>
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
                                <i class='bx bx-file bx-sm me-2'></i>Document Section
                            </h5>
                            <div class="card-action-element btn-pinned">
                                <button class="btn btn-label-secondary btn-sm" @click="showDocumentModalToggle()"><i class='bx bx-plus-circle'></i> Add Document</button>
                            </div>
                        </div>
                        <table class="table" v-if="jobApplicantInfo.documents && jobApplicantInfo.documents.length">
                            <thead class="table-light">
                                <tr>
                                    <th>SL.</th>
                                    <th>Document Type</th>
                                    <th>Document</th>
                                </tr>
                            </thead>
                            <tbody class="table-border-bottom-0">
                                <tr v-for="(document, docIndex) in jobApplicantInfo.documents" :key="docIndex">
                                    <td>{{ docIndex + 1 }}</td>
                                    <td><span v-if="document.document_type" v-html="document.document_type.name"></span></td>
                                    <td>
                                        <p>
                                            <a :href="document.document_url" download="download" target="_blank">{{ document.original_name }}</a>
                                            <i class="fa fa-times-circle font-size-20 ml-2 mt-75 delete-icon" @click="deleteAttachment(document)"></i>
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <!--End Document Section -->
                </div>
            </div>

            
            <b-modal ref="personalInfoModal" size="xl" hide-footer>
                <template #modal-title>
                    <span class="text-primary">Edit Personal Information</span>
                </template>

                    <personal-info-modal
                        :jobApplicantInfo="jobApplicantInfo"
                        :job_vacancy_id="jobApplicantInfo.job_vacancy_id" 
                        v-on:personalInfoModalToggle="personalInfoModalToggle"
                        v-on:getApplicantById="getApplicantData"
                        />
            </b-modal>
            
            <b-modal ref="educationModal" size="xl" hide-footer>
                <template #modal-title>
                    <span class="text-primary">{{ editEducationItem ? 'Edit' : 'Add New' }} Education</span>
                </template>

                <education-modal 
                    :jobApplicantInfo="jobApplicantInfo"
                    :education="editEducationItem"
                    v-on:educationModalToggle="educationModalToggle"
                    v-on:getApplicantById="getApplicantData"
                    />
            </b-modal>
            
            <b-modal ref="trainingModal" size="xl" hide-footer>
                <template #modal-title>
                    <span class="text-primary">{{ editTrainingItem ? 'Edit' : 'Add New' }} Training</span>
                </template>

                    <training-modal
                        :jobApplicantInfo="jobApplicantInfo"
                        :training="editTrainingItem" 
                        v-on:trainingModalToggle="trainingModalToggle"
                        v-on:getApplicantById="getApplicantData"
                    />
            </b-modal>
            
            <b-modal ref="workExperienceModal" size="xl" hide-footer>
                <template #modal-title>
                    <span class="text-primary">{{ editWorkExperienceItem ? 'Edit' : 'Add New' }} Work Experience</span>
                </template>

                    <employment-modal
                        :jobApplicantInfo="jobApplicantInfo"
                        :employment="editWorkExperienceItem" 
                        v-on:workExperienceModalToggle="workExperienceModalToggle"
                        v-on:getApplicantById="getApplicantData"
                    />
            </b-modal>
            
            <b-modal ref="languageModal" size="xl" hide-footer>
                <template #modal-title>
                    <span class="text-primary">{{ editLanguageItem ? 'Edit' : 'Add New' }} Language Proficiency</span>
                </template>

                    <language-modal
                        :jobApplicantInfo="jobApplicantInfo"
                        :language_prof="editLanguageItem" 
                        v-on:languageModalToggle="languageModalToggle"
                        v-on:getApplicantById="getApplicantData"
                    />
            </b-modal>
            
            <b-modal ref="referenceModal" size="xl" hide-footer>
                <template #modal-title>
                    <span class="text-primary">{{ editReferenceItem ? 'Edit' : 'Add New' }} Reference</span>
                </template>

                    <reference-modal
                        :jobApplicantInfo="jobApplicantInfo"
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
                        :jobApplicantInfo="jobApplicantInfo"
                        :document="editDocumentItem" 
                        v-on:documentModalToggle="documentModalToggle"
                        v-on:getApplicantById="getApplicantData"
                        />
            </b-modal>



        </main-layout>
    </section>
</template>
<script>
import MainLayout from '../../../Partials/MainLayout.vue';
import EducationModal from './EducationModal.vue';
import TrainingModal from './TrainingModal.vue';
import EmploymentModal from './EmploymentModal.vue';
import LanguageModal from './LanguageModal.vue';
import ReferenceModal from './ReferenceModal.vue';
import PersonalInfoModal from './PersonalInfoModal.vue';
import CropImageUpload from 'vue-image-crop-upload/upload-2.vue';
import DocumentModal from './DocumentModal.vue';
import Swal from 'sweetalert2'

export default {
    name: 'JobApplicantDetails',
    metaInfo: {
        titleTemplate: '%s | Applicant Details'
    },
    props: [],
    components: {
    MainLayout,
    EducationModal,
    TrainingModal,
    EmploymentModal,
    LanguageModal,
    ReferenceModal,
    PersonalInfoModal,
    CropImageUpload,
    DocumentModal
},
    data() {
        return {
            showUploadComponent: false,
            jobId: {},
            employeeId: {},
            jobVacancyItem: {},
            jobApplicantInfo: {},
            editTrainingItem: {},
            editEducationItem: {},
            editEmploymentItem: {},
            editWorkExperienceItem: {},
            editLanguageItem: {},
            editReferenceItem: {},
            editDocumentItem: {},
        }
    },
    computed: {
        photoUploadUrl: function () {
            return this.base_url + '/api/v1/client/ajax/upload_employee_photo';
        },
        headers: function() {
            var headers={
                'Authorization': 'Bearer '+ this.api_token,
                'Access-Control-Allow-Origin' : '*',
                'App-Url': this.base_url ? this.base_url: '#',
                'EmployeeId': this.jobApplicantInfo ? this.jobApplicantInfo.id : '',
            };
            return headers
        },
    },
    methods: {
        toggleUploadButton() {
            this.showUploadComponent = !this.showUploadComponent;
        },
        cropSuccess(imgDataUrl, field){
            console.log('-------- crop success --------');
            this.imgDataUrl = imgDataUrl;
            console.log('field: ' + field);
        },
        cropUploadSuccess(jsonData, field){
            console.log('-------- upload success --------');
            // console.log(jsonData);
            // this.form.lead.profile_photo = jsonData.data.logo_url
            // console.log('jsonData.data.success', jsonData.data.success)
            if (jsonData.data.success) {
                this.toggleUploadButton()
                this.getApplicantById(this.jobId, this.employeeId)
            }
            console.log('field: ' + field);
        },
        cropUploadFail(status, field){
            console.log('-------- upload fail --------');
            console.log(status);
            console.log('field: ' + field);
        },
        personalInfoModalToggle() {
            this.$refs.personalInfoModal.toggle()
        },
        showEducationModalToggle(item = null) {
            if (item) {
                this.editEducationItem = item
                this.editEducationItem.file = null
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
                        file: null
                    }
            }
            this.educationModalToggle()
        },
        educationModalToggle() {
            this.$refs.educationModal.toggle()
        },
        showTrainingModalToggle(item = null) {
            if (item) {
                this.editTrainingItem = item
                this.editTrainingItem.file = null
            } else {
                this.editTrainingItem = {
                        training_title: "",
                        country_id: null,
                        description: "",
                        training_year: "",
                        institute: "",
                        duration: "",
                        location: "",
                        file: null
                    }
            }
            this.trainingModalToggle()
        },
        trainingModalToggle() {
            this.$refs.trainingModal.toggle()
        },
        showWorkExperienceModalToggle(item = null) {
            if (item) {
                this.editWorkExperienceItem = item
                this.editWorkExperienceItem.file = null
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
                        file: null
                    }
            }
            this.workExperienceModalToggle()
        },
        workExperienceModalToggle() {
            this.$refs.workExperienceModal.toggle()
        },
        showLanguageModalToggle(item = null) {
            if (item) {
                this.editLanguageItem = item
            } else {
                this.editLanguageItem = {
                    language: "",
                    reading: null,
                    writing: null,
                    speaking: null
                }
            }

            this.languageModalToggle()
        },
        languageModalToggle() {
            this.$refs.languageModal.toggle()
        },
        showReferenceModalToggle(item = null) {
            if (item) {
                this.editReferenceItem = item
                this.editReferenceItem.file = null
            } else {
                this.editReferenceItem = {
                    name: "",
                    designation: "",
                    organization: "",
                    relation: "",
                    email: "",
                    phone: "",
                    country_code: "",
                    address: ""
                }
            }
            this.referenceModalToggle()
        },
        referenceModalToggle() {
            this.$refs.referenceModal.toggle()
        },
        showDocumentModalToggle(item = null) {
            if (item) {
                this.editDocumentItem = item
                this.editDocumentItem.file = null
            } else {
                this.editDocumentItem = {
                    document_type_id: null,
                    file: null,
                }
            }
            this.documentModalToggle()
        },
        documentModalToggle() {
            this.$refs.documentModal.toggle()
        },
        getApplicantData($evant) {
            this.getApplicantById(this.jobId, this.employeeId)
        },
        getApplicantById: async function (job_id, employee_id) {
            const ref = this
            const jq = ref.jq()

            try {
                this.wait_me('.wait_me_list')
                const params = { job_id: job_id, employee_id: employee_id }
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_applicant_by_id"), params)
                this.jobVacancyItem = res.data.jobVacancy
                this.jobApplicantInfo = res.data.employee

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                this.wait_me('.wait_me_list', 'hide')
            }
        },
        deleteAttachment: async function (item) {

            const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to delete?',
                // text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.deleteAttachmentConfirmed(item)
                }
            })
        },
        deleteAttachmentConfirmed: async function(attachment){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/delete_aws_media_document_by_id');
            let jq=ref.jq();

            try {
                this.wait_me('.wait_me_document_section')
                let res = await jq.post(url, attachment);
                ref.alert(res.msg)
                this.getApplicantById(this.jobId, this.employeeId)

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                this.wait_me('.wait_me_document_section', 'hide')
            }
        },
    },
    created: function () {
        this.setup_urls();
        if (!this.$route.params.job_id && !this.$route.params.employee_id) {
            this.$router.push(`/hr/recruitments/job`);
        } else {
            const job_id = this.hash_id(this.$route.params.job_id, false)[0]
            const employee_id = this.hash_id(this.$route.params.employee_id, false)[0]
            if (!job_id) {
                this.$router.push(`/hr/recruitments/jobs`);
            }
            if (!employee_id) {
                this.$router.push(`/hr/recruitments/jobs`);
            }
        }
    },
    mounted: function () {
        if (this.$route.params.job_id) {
            this.jobId = this.hash_id(this.$route.params.job_id, false)[0]
            this.employeeId = this.hash_id(this.$route.params.employee_id, false)[0]
            this.getApplicantById(this.jobId, this.employeeId)
        }
    },
}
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
</style>
