<template>
    <sidebar-modal ref="sidebarModal" :title="form_data.id ? 'Update User' : 'Add New User'" :width="'500px'">

        <div class="p-3 wait_me border-top">
            <div class="row">
                <div class="col-12 mb-1" v-if="!form_data.id">
                    <label class="form-label" for="employee_id">Set As Employee</label><span class="text-danger"> * </span>
                    <treeselect :options="employeeList" v-model="form_data.employee_id" id="employee_id"
                        placeholder="Select Employee" />
                </div>
                <div class="col-6 mb-1" v-if="!form_data.id">
                    <label class="form-label" for="first_name">First Name</label><span class="text-danger"> * </span>
                    <input type="text" class="form-control" id="first_name" v-model="form_data.first_name"
                        placeholder="Enter First Name" readonly />
                </div>
                <div class="col-6 mb-1" v-if="!form_data.id">
                    <label class="form-label" for="last_name">Last Name</label><span class="text-danger"> * </span>
                    <input type="text" class="form-control" id="last_name" v-model="form_data.last_name"
                        placeholder="Enter Last Name" readonly />
                </div>
                <div class="col-6 mb-1">
                    <label class="form-label" for="last_name">Username</label><span class="text-danger"> * </span>
                    <input type="text" class="form-control" id="last_name" v-model="form_data.username"
                        placeholder="Enter Last Name" />
                </div>
                <div class="col-6 mb-1">
                    <label class="form-label" for="email">Email</label><span class="text-danger"> * </span>
                    <input type="text" class="form-control" id="email" v-model="form_data.email"
                        placeholder="Enter Last Name" />
                </div>

                <div class="col-6 mb-1" v-if="form_data.id">
                    <label class="form-label" for="passwordField">Password</label>
                    <input type="password" class="form-control" id="passwordField" v-model="form_data.passwordField"
                        placeholder="Enter Password" />
                </div>

                <!-- <div class="col-6 mb-1">
                    <label class="form-label" for="user_type">User Type</label><span class="text-danger"> * </span>
                    <treeselect :options="userTypeList" v-model="form_data.user_type" id="user_type" placeholder="Select User Type" />
                </div> -->
                <div :class="form_data.id ? 'col-6 mb-1' : 'col-12 mb-1'">
                    <label class="form-label" for="role_id">User Role</label><span class="text-danger"> * </span>
                    <treeselect :options="company_roles" v-model="form_data.role_id" id="role_id"
                        placeholder="Select User Role" />
                </div>
            </div>

            <div class="row mt-2">
                <div class="col text-right">
                    <button class="btn btn-label-secondary btn-sm btn-sm-custom" v-if="form_data.id" @click="updateData()">
                        <span class="d-sm-inline-block d-none me-sm-1">Update</span>
                    </button>
                    <button class="btn btn-label-secondary btn-sm btn-sm-custom" v-else @click="saveData()">
                        <span class="d-sm-inline-block d-none me-sm-1">Save</span>
                    </button>
                </div>
            </div>
        </div>

    </sidebar-modal>
</template>

<script>
import SidebarModal from '../../SidebarModal.vue';
import Treeselect from '@riophae/vue-treeselect'

export default {
    name: 'AddUserModal',
    props: ['employeeList'],
    components: {
        SidebarModal,
        Treeselect
    },
    data() {
        return {
            form_data: {
                id: '',
                name: '',
                first_name: '',
                last_name: '',
                username: '',
                email: '',
                passwordField: '',
                user_type: null,
                role_id: null,
                employee_id: null,
            },
            company_roles:[]
        }
    },
    computed: {
        roleDropdownList: function () {
            let roleList = []
            if (this.dropdownList.roles && this.dropdownList.roles.length) {
                this.dropdownList.roles.forEach(item => {
                    if (this.auth_user) {
                        if (item.company_id === this.auth_user.company_id) {
                            roleList.push(item)
                        }
                    }
                })
            }
            return roleList
        }
    },
    created: function () {
        this.setup_urls()
    },
    watch: {
        'form_data.employee_id': function (employeeId) {
            if (employeeId) {
                let employeeObj = this.employeeList.find(item => item.id === employeeId)
                if (employeeObj) {
                    this.form_data.first_name = employeeObj.first_name
                    this.form_data.last_name = employeeObj.last_name
                    this.form_data.name = employeeObj.first_name + ' ' + employeeObj.last_name
                    this.form_data.email = employeeObj.email
                }

            }
        }
    },
    methods: {
        resetData: function () {
            this.form_data = {
                id: '',
                name: '',
                first_name: '',
                last_name: '',
                username: '',
                email: '',
                passwordField: '',
                user_type: null,
                role_id: null,
            }
        },
        setData: function (editItem = '') {
            this.resetData()
            if (editItem) {
                this.form_data = JSON.parse(JSON.stringify(editItem))
            }
        },
        saveData: async function () {
            let ref = this;
            let jq = ref.jq();
            try {
                ref.wait_me('.wait_me')
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_user_data'), this.form_data);
                this.alert(res.msg)
                this.$emit('getListData')
                this.$refs.sidebarModal.hideSidebar()
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                ref.wait_me('.wait_me', 'hide')
            }
        },
        updateData: async function () {
            let ref = this;
            let jq = ref.jq();
            try {
                ref.wait_me('.wait_me')
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_user_data'), this.form_data);
                this.alert(res.msg)
                this.$emit('getListData')
                this.$refs.sidebarModal.hideSidebar()
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                ref.wait_me('.wait_me', 'hide')
            }
        },
        add_edit_user_init_data: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/add_edit_user_init_data');

            ref.wait_me('.wait_me');

            try {

                let res=await jq.get(url);
                ref.company_roles=res.data.company_roles;
                
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }finally{
                ref.wait_me('.wait_me', 'hide');
            }

        }
    },
    mounted: function(){
        this.add_edit_user_init_data();
    }
}
</script>
