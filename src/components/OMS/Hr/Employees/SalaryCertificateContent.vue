<template>
  <div class="salary-certificate">
    <!-- Company Header -->
    <div class="row bg-info p-3">
      <div class="col-md-12 text-center">
        <h1 class="display-5 text-white">{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</h1>
        <p class="text-white">House 37, Road 3, Sector 9, Uttara, Dhaka, Bangladesh</p>
        <p class="text-white">Contact: +8801715864162</p>
      </div>
    </div>

    <!-- Certificate Intro -->
    <div class="row p-3">
      <div class="col-md-12 pl-5 pe-5">
        <p class="mb-2">Date: {{ dDate(new Date()) }}</p>
        <p class="text-justify">To Whom It May Concern,</p>
        <p class="text-justify">
          This is to certify that <strong>{{ `${employeeItemInfo.first_name} ${employeeItemInfo.last_name}` }}</strong> is working in <strong>{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</strong> as <strong>{{ employeeItemInfo.jobTitle }}</strong>. In the scale of pay, <strong>BDT {{ totalSalary }}</strong> is being drawn monthly as detailed below:
        </p>
      </div>
    </div>

    <!-- Salary Table -->
    <div class="row p-3">
      <div class="col-md-12 pl-5 pe-5">
        <table class="table table-bordered text-center">
          <thead>
            <tr>
              <th>SL.</th>
              <th>Payroll name</th>
              <th class="text-right">Amount</th>
            </tr>
          </thead>
          <tbody class="table-border-bottom-0" v-if="payrollList && payrollList.length > 0">
            <tr v-for="(item, index) in payrollList" :key="index">
              <td>{{ index + 1 }}</td>
              <td>{{ item.payroll_head.name }}</td>
              <td class="text-right">{{ item.amount }}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th class="text-left" colspan="2">Total</th>
              <th class="text-right">{{ totalSalary }}</th>
            </tr>
          </tfoot>
        </table>

        <p class="text-justify">
          <strong>Net Salary:</strong> BDT - {{ salaryInWords }} Only
        </p>

        <p class="text-justify">Regards,</p>
        <p class="mb-1"><strong>{{ employeeItemInfo.hrManagerName }}</strong></p>
        <p class="mb-1">{{ employeeItemInfo.hrManagerTitle }}</p>
        <p class="mb-1">{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</p>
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
  name: 'SalaryCertificate',
  props: ['employeeItemInfo', 'payrollList'],
  computed: {
    totalSalary() {
        return this.payrollList
            .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    },
    salaryInWords() {
        return this.convertNumberToWords(this.totalSalary);
    }
  },
  methods: {
    convertNumberToWords(amount) {
      const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
      return words[amount] || amount.toString();
    }
  },

}
</script>

<style scoped>
.salary-certificate {
  color: #000;
}
.table th,
.table td {
  vertical-align: middle !important;
}
</style>
