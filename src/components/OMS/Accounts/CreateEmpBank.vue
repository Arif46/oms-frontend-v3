<template>
    <section>
        <input type="hidden" v-model="bankForm.id">
        <div class="form-row">
            <div class="form-group col-md-6">
                <label for="inputAddress">Bank Name <span class="text-danger">*</span></label>
                <input type="text" class="form-control" id="inputAddress" v-model="bankForm.name" placeholder="Write Bank Name">
            </div>
            <div class="form-group col-md-6">
                <label for="inputAddress">Branch Name <span class="text-danger">*</span></label>
                <input type="text" class="form-control" id="inputAddress" v-model="bankForm.branch" placeholder="Write Branch Name">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group col-md-6">
                <label for="inputAddress">Account Name <span class="text-danger">*</span></label>
                <input type="text" class="form-control" id="inputAddress" v-model="bankForm.acc_name" placeholder="Write Account Name">
            </div>
            <div class="form-group col-md-6">
                <label for="inputAddress">Account Number <span class="text-danger">*</span></label>
                <input type="text" class="form-control" id="inputAddress" v-model="bankForm.acc_no" placeholder="Write Account Number">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group col-md-6">
                <label for="inputAddress">Employee</label>
                <select 
                    class="form-select form-control" 
                    v-model="bankForm.emp_id"
                >
                    <option value="null">Select Employee</option>
                    <option v-for="item in employeeList" :key="item.id" :value="item.id">
                        {{ item.label }}
                    </option>
                </select>
            </div>
            <div class="form-group col-md-6">
                <label for="inputAddress">Address </label>
                <input type="text" class="form-control" id="inputAddress" v-model="bankForm.address" placeholder="Write Address">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group col-md-6">
                <label for="inputAddress">Routing Number</label>
                <input type="text" class="form-control" id="inputAddress"  v-model="bankForm.route_number" placeholder="Write Routing Number">
            </div>
            <div class="form-group col-md-6">
                <label for="inputAddress">SWIFT Code</label>
                <input type="text" class="form-control" id="inputAddress"  v-model="bankForm.swift_code" placeholder="Write SWIFT Code">
            </div>
        </div>
        <div class="form-group">
            <label for="inputAddress">Other Details </label>
            <input type="text" class="form-control" id="inputAddress" v-model="bankForm.details" placeholder="Write Details Info">
        </div>
        <div class="form-group">
            <div class="form-check">
            <input class="form-check-input" type="checkbox" id="gridCheck"  v-model="bankForm.status">
            <label class="form-check-label" for="gridCheck">
                Active
            </label>
            </div>
        </div>
        <b-button type="button" class="btn btn-primary pull-right" @click="saveNewBank()">{{ btnName }}</b-button>
    </section>
</template>

<script>
    import Swal from 'sweetalert2';
    export default{
        props: ['bankItem'],
        components: {},
        data() {
            return {
                bankForm: {
                    id: null,
                    name: null,
                    branch: null,
                    address: null,
                    route_number: null,
                    swift_code: null,
                    emp_id: null,
                    details: null,
                    acc_name: null,
                    acc_no: null,
                    status: true,
                },
                btnName: 'Save',
                employeeList: [],
            }
        },
        methods:{
            getEmployees: async function() {
                const ref = this;
                const jq = ref.jq();
                try {
                    const res = await jq.get(ref.apiUrl("api/v1/client/ajax/active_employee_list"));
                    if (res.data && res.data.employees && res.data.employees.length) {
                        this.employeeList = res.data.employees.map(e => ({
                            id: e.id,
                            label: `${e.first_name} ${e.last_name}${e.employee_code ? ' (' + e.employee_code + ')' : ''}`,
                        }));
                    } else {
                        this.employeeList = [];
                    }
                } catch (err) {
                    ref.alert(ref.err_msg(err), "error");
                }
            },
            saveNewBank: async function () {
                let ref = this;
                let jq = ref.jq();

                try {
                    // ref.wait_me(".wait_me_ladder_users");
                    let res = await jq.post(ref.apiUrl('api/v1/client/ajax/emp_create_update_bank_info'), this.bankForm);
                    Swal.fire({
                        // position: 'top-end',
                        icon: 'success',
                        title: res.msg,
                        showConfirmButton: false,
                        timer: 1500
                    })
                    
                    this.$emit('getBankInfos');
                    // this.ladderUserListShow = true
                    // this.getLadderUsersData();
                } catch (err) {
                    ref.alert(ref.err_msg(err), "error");
                } finally{
                    // ref.wait_me(".wait_me_ladder_users", "hide");
                }
            },
        },
        created: function() {
            this.setup_urls();
            this.getEmployees();
        },
        mounted: function(){
            if(this.bankItem) {
                this.bankForm.id = this.bankItem.id;
                this.bankForm.name = this.bankItem.bank_name;
                this.bankForm.branch = this.bankItem.branch_name;
                this.bankForm.acc_name = this.bankItem.account_name;
                this.bankForm.acc_no = this.bankItem.account_number;
                this.bankForm.address = this.bankItem.address;
                this.bankForm.route_number = this.bankItem.routing_number;
                this.bankForm.emp_id = this.bankItem.emp_id;
                this.bankForm.swift_code = this.bankItem.swift_code;
                this.bankForm.details = this.bankItem.details;
                this.bankForm.status = this.bankItem.status?true:false;
            }
            
            if(this.bankForm.id > 0){
                this.btnName = "Update";
            }else{
                this.btnName = "Save";
            }
            
        }
    }
</script>
<style>
.btn-primary{
    background: #13426C!important;
    color:#ffffff!important;
}

</style>