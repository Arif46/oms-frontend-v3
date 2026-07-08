<template>
    <div class="noc-letter">
        <div class="row bg-info p-3">
            <div class="col-md-12 text-center">
                <h1 class="display-5 text-white">{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</h1>
                <p class="text-white">Address: 
                    <span v-if="employeeItemInfo.company && employeeItemInfo.company.head_office && employeeItemInfo.company.head_office.address">
                        {{ employeeItemInfo.company.head_office.address.address ? `${employeeItemInfo.company.head_office.address.address}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.area ? `${employeeItemInfo.company.head_office.address.area.name}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.district ? `${employeeItemInfo.company.head_office.address.district.name}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.state ? `${employeeItemInfo.company.head_office.address.state.name}.` : '' }}
                    </span>
                </p>
            </div>
        </div>
        <div class="row p-3">
            <div class="col-md-12 pl-5 pe-5">
                <p class="mb-2">Date: {{ dDate(new Date()) }}</p>
                <p class="text-justify">To Whom It May Concern,</p>
                <p class="text-justify">
                    This is to certify that <strong>{{ `${employeeItemInfo.first_name} ${employeeItemInfo.last_name}` }}</strong> was a <strong>{{ employeeItemInfo.jobTitle }}</strong> of <strong>{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</strong>. He/She has worked on various projects for both government and private companies, showcasing excellent performance during his/her tenure from <strong>{{ dDate(employeeItemInfo.start_date) }}</strong> to <strong>{{ dDate(employeeItemInfo.end_date) }}</strong>.
                </p>
                <p class="text-justify">
                    During his/her time with us, <strong>{{ `${employeeItemInfo.first_name} ${employeeItemInfo.last_name}` }}</strong> was an excellent performer in the software team. As far as I know, he/she is honest, sincere, and maintains a good moral character.
                </p>
                <p class="text-justify">
                    I have no hesitation in recommending <strong>{{ `${employeeItemInfo.first_name} ${employeeItemInfo.last_name}` }}</strong> for any future endeavors. I am confident that he/she will continue to excel in his/her career and make significant contributions wherever he/she goes.
                </p>
                <p class="text-justify">I wish him/her all the best in his/her future endeavors.</p>
                <p class="text-justify">Sincerely,</p>
            </div>
        </div>
          <div class="row p-3">
            <div class="col-md-12 mt-5 pl-5 pe-5">
                <p class="mb-1"><strong>CEO</strong></p>
                <p class="mb-1">{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</p>
                <div v-if="employeeItemInfo.company && employeeItemInfo.company.head_office && employeeItemInfo.company.head_office.address">
                    <p class="mb-0">
                        <span v-if="employeeItemInfo.company.head_office.address.address">
                            {{ `${employeeItemInfo.company.head_office.address.address}` }}
                        </span>
                    </p>
                    <p class="mb-0">
                        {{ employeeItemInfo.company.head_office.address.area ? `${employeeItemInfo.company.head_office.address.area.name}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.district ? `${employeeItemInfo.company.head_office.address.district.name}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.state ? `${employeeItemInfo.company.head_office.address.state.name}.` : '' }}
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'ExperienceLetterContent',
    props: ['employeeItemInfo'],
    methods: {
        dDate(date) {
            const options = { day: 'numeric', month: 'long', year: 'numeric' };
            return new Date(date).toLocaleDateString('en-GB', options);
        }
    }
}
</script>

<style scoped>
.noc-letter {
    color: #000;
}
</style>
