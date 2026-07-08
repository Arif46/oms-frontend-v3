<template>
    <section style="margin-top: -30px;">
    <!-- <template #modal-title> -->
        <div v-if="ladderUserListShow" class="form-row mt-2">
              <div class="col-sm-12 text-right">
                <span v-tooltip="'Assign Project User'" @click="addNewLadderUser()" class="profile_name hand">
                    <i class="fa fa-plus user-add"></i>
                    <i class="fa fa-user" style="font-size: 13px;color: #aeacb0;"></i>
                </span>
              </div>
            </div>
            <div v-if="!ladderUserListShow" class="row mt-2 wait_me_ladder_users">
              <div class="col">
                <div class="row">
                  <div class="col">
                    <div class="form-group">
                        <label class="form-label" for="user_id">Project User <span class="text-danger">*</span></label>
                        <treeselect :options="map_treeselect(users)" placeholder="Select access type"
                        id="user_id" v-model="ladderUserForm.user_id"/>
                    </div>
                  </div>
                  <div class="col">
                    <div class="form-group">
                        <label class="form-label" for="lead_id">Access Type <span class="text-danger">*</span></label>
                        <treeselect :options="ladderStatusList" placeholder="Select access type"
                        id="lead_id" v-model="ladderUserForm.access_type_id"/>
                    </div>
                  </div>
                </div>

                <div class="table-responsive">
                    <table class="table table-sm no-head-bg">
                    <thead>
                    <tr>
                        <th class="text-center">View</th>
                        <th class="text-center">Edit</th>
                        <th class="text-center">Create Task</th>
                        <th class="text-center">Update Stage</th>
                        <th class="text-center">View Logs</th>
                        <th class="text-center">Sensitive Data</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_view"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_edit"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_create_task"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_update_stage"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_view_logs"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_view_sensitive"></td>
                    </tr>
                    </tbody>
                    </table>
                </div>

                <div class="row">
                  <div class="col" style="text-align: right;">
                    <b-button class="btn btn-danger btn-sm mr-2" @click="ladderUserListShow = true">Cancel</b-button>
                    <b-button class="btn btn-primary btn-sm" @click="saveLadderUser()">Save</b-button>
                  </div>
                </div>
              </div>
            </div>
        <div v-if="ladderUserListShow" class="row mt-2 wait_me_ladder_users">
            
            <div class="col">
                <div class="table-responsive text-nowrap load">
                    <table class="table">
                        <thead>
                            <tr>
                            <th class="text-center text-white">SL#</th>
                            <th width="70%" class="text-left text-white">User Name</th>
                            <th width="70%" class="text-left text-white">Access Type</th>
                            <th class="text-right text-white" style="padding-right: 10px;">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-if="ladder_users && !ladder_users.length">
                            <td class="text-center text-danger" colspan="4">Found no data</td>
                            </tr>
                            <template v-else >
                                <tr v-for="(item, index) in ladder_users" :key="index">
                                    <td class="text-center">{{index+1}}</td>
                                    <td class="text-left">
                                    <img v-if="cn(item, 'user.avatar.exists')" class="task-avater mr-1" :src="item.user.avatar.url" v-tooltip="cn(item, 'user.name', 'User photo')" :key="'image'+index"/>
                                    <span class="text-body text-truncate fw-semibold" v-html="cn(item, 'user.name')"></span>
                                    </td>
                                    <td class="text-left">
                                    <span v-if="item.access_type" class="text-body text-truncate fw-semibold" v-html="item.access_type.name"></span>
                                    </td>
                                    <td class="text-right">
                                    <button v-tooltip="'Delete User'" class="btn btn-sm btn-icon icon-hover text-danger" @click="deleteLadderUser(item)"><i class="bx bx-trash"></i></button>
                                    </td>
                                </tr>
                            </template>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    <!-- </template> -->
    </section>
</template>

<script>
    import Treeselect from "@riophae/vue-treeselect";
    import Swal from 'sweetalert2';
    const date = new Date();
    export default {
        props:['ladder_info'],
        components:{
            Treeselect,
        },
        data(){
            return{
                ladderUserListShow: true,
                ladder_id: null,
                ladder_users: [],
                users: [],
                ladderUserForm: {
                    task_ladder_id: this.ladder_info.id,
                    user_id: null,
                    access_type_id: null,
                    can_view: true,
                    can_edit: true,
                    can_create_task: true,
                    can_update_stage: false,
                    can_view_logs: false,
                    can_view_sensitive: false
                },
                // this.ladder_info.ladder_users
            }
        },
        methods:{
            addNewLadderUser() {
                this.ladderUserListShow = false
            },
            deleteLadderUser:async function (item) {
                const swalWithBootstrapButtons = Swal.mixin({
                    customClass: {
                        confirmButton: 'btn btn-success',
                        cancelButton: 'btn btn-danger'
                    },
                    buttonsStyling: false
                })

                swalWithBootstrapButtons.fire({
                    title: 'Are you sure to delete?',
                    text: "You won't be able to revert this!",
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
                        this.deleteLadderUserConfirmed(item)
                    }
                })
            },
            deleteLadderUserConfirmed: async function (item) {
                let ref = this;
                let jq = ref.jq();

                try {
                    ref.wait_me(".wait_me_ladder_users");
                    let res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_ladder_user'), { id: item.id });
                    Swal.fire({
                        icon: 'success',
                        title: res.msg,
                        showConfirmButton: false,
                        timer: 1500
                    })
                    this.getLadderUsersData();
                    // this.get_task_init_data();
                    this.$emit('getLadderInfos');
                } catch (err) {
                    ref.alert(ref.err_msg(err), "error");
                } finally{
                    ref.wait_me(".wait_me_ladder_users", "hide");
                }
            },
            getLadderUsersData: async function(){
                let ref=this;
                let jq=ref.jq();
                ref.ladder_id = this.ladder_info.id;
                let form_data={
                ladder_id: ref.ladder_id
                }

                try {
                ref.wait_me(".wait_me_ladder_users");
                let res=await jq.get(ref.apiUrl('api/v1/client/ajax/get_ladder_users_list'), form_data);
                this.ladder_users = res.data.list
                this.users = res.data.users

                } catch (error) {
                    ref.alert(ref.err_msg(error), 'error')
                } finally{
                    ref.wait_me(".wait_me_ladder_users", "hide");
                }
            },
            saveLadderUser: async function () {
                let ref = this;
                let jq = ref.jq();

                try {
                    ref.wait_me(".wait_me_ladder_users");
                    let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_ladder_user'), this.ladderUserForm);
                    Swal.fire({
                        // position: 'top-end',
                        icon: 'success',
                        title: res.msg,
                        showConfirmButton: false,
                        timer: 1500
                    })
                    
                    this.$emit('getLadderInfos');
                    this.ladderUserListShow = true
                    this.getLadderUsersData();
                } catch (err) {
                    ref.alert(ref.err_msg(err), "error");
                } finally{
                    ref.wait_me(".wait_me_ladder_users", "hide");
                }
            },
        },
        computed:{
            ladderStatusList: function () {
                const ladderStatuses = this.getStatuseByGroupCode('ladder_access_types')
                if (ladderStatuses && ladderStatuses.length) {
                    return ladderStatuses.map(item => {
                        return {
                            id: item.id,
                            label: item.name,
                        }
                    })
                } else {
                    return []
                }
            }
        },
        created: function(){
            this.setup_urls();
        },
        mounted(){
            this.getLadderUsersData()
        }
    }
</script>
<style scoped>
    .profile_name{
        position: relative;
        width: 25px;
        height: 25px;
        border-radius: 50px;
        padding: 7px 3px;
        margin-right:5px;
        border: 0.6px dashed #aeacb0;
        padding: 0 5px 0 5px;
        background: white;
        color: #ddd;
    }
    .user-add{
        position: absolute;
        right: 3px;
        top: 13px;
        font-size: 6px;
        background: #979797;
        border-radius: 20px;
        padding: 2px;
    }

    .no-head-bg thead th {
        background-color: transparent !important;
    }
</style>