<template>
    <section>
        <div>
            <treeselect
                :options="users"
                placeholder="Select Employees"
                @input="editTaskEmployee()"
                v-model="user_ids"
                :multiple="true"
                :append-to-body="true"
                :open-direction="'bottom'"
                :z-index="3000"
            />
        </div>
        <!-- <button class="btn btn-success btn-sm" @click="addLadderUser()" style="margin-top: 10px;">Assign Ladder User</button> -->

        <b-modal ref="ladderUsersListModal" size="md" centered scrollable>
          <template #modal-title>
              <div class="row">
                <div class="col">
                  <span class="text-dark-blue" v-html="'Ladder Users'"></span>
                </div>
              </div>
          </template>

          <div class="wait_me_leadlist">
            <!-- <div v-if="ladderUserListShow" class="form-row mt-1">
              <div class="col-sm-7">
                <input type="text" v-model="ladderUserSearch.name" class="form-control" placeholder="Enter Lead Name Or Email">
              </div>
              <div class="col-sm-5">
                <div class="form-row">
                  <div class="col-md-6">
                    <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="ladderUserSearchData()">
                      <i class="fa fa-search"></i> Search
                    </button>
                  </div>
                  <div class="col-md-6">
                    <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom" @click="clearLadderSearch()">Clear</button>
                  </div>
                </div>
              </div>
            </div> -->
            <div v-if="ladderUserListShow" class="form-row mt-2">
              <div class="col-sm-12 text-right">
                <span v-tooltip="'Assign Ladder User'" @click="addNewLadderUser()" class="profile_name hand">
                    <i class="fa fa-plus user-add"></i>
                    <i class="fa fa-user" style="font-size: 13px;color: #aeacb0;"></i>
                </span>
                <!-- <i v-tooltip="'Send Email'" @click="addNewLadderUser()" class="fa fa-plus text-primary-link hand"></i> -->
              </div>
            </div>
            <div v-if="!ladderUserListShow" class="row mt-2 wait_me_ladder_users">
              <div class="col">
                <div class="row">
                  <div class="col">
                    <div class="form-group">
                        <label class="form-label" for="lead_id">Ladder User <span class="text-danger">*</span></label>
                        <treeselect v-model="ladderUserForm.user_id" :options="users" placeholder="Select access type"
                        id="lead_id" />
                    </div>
                  </div>
                </div>
                <div class="row">
                  <div class="col">
                    <div class="form-group">
                        <label class="form-label" for="lead_id">Access Type <span class="text-danger">*</span></label>
                        <treeselect v-model="ladderUserForm.access_type_id" :options="ladderStatusList" placeholder="Select access type"
                        id="lead_id" />
                    </div>
                  </div>
                </div>
                <div class="row">
                  <div class="col">
                    <b-button class="btn btn-danger btn-sm mr-2" @click="ladderUserListShow = true">Cancel</b-button>
                    <b-button class="btn btn-success btn-sm" @click="saveLadderUser()">Save</b-button>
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
                      <tr v-if="ladderUserList && !ladderUserList.length">
                        <td class="text-center text-danger" colspan="4">Found no data</td>
                      </tr>
                      <template v-else >
                        <tr v-for="(item, index) in ladderUserList" :key="index">
                          <td class="text-center">{{index+1}}</td>
                          <td class="text-left">
                            <img v-if="cn(item, 'user.avatar.exists')" class="task-avater mr-1" :src="item.user.avatar.url" v-tooltip="cn(item, 'user.name', 'User photo')" :key="'image'+item_index"/>
                            <span class="text-body text-truncate fw-semibold" v-html="cn(item, 'user.name')"></span>
                          </td>
                          <td class="text-left">
                            <span v-if="item.access_type" class="text-body text-truncate fw-semibold" v-html="item.access_type.name"></span>
                          </td>
                          <td class="text-right">
                            <!-- <button v-tooltip="'Delete User'" class="btn btn-outline-primary btn-sm" @click="deleteLadderUser(item)"><span class="text-truncate"><i class="fa fa-times"></i></span></button> -->
                            <button v-tooltip="'Delete User'" class="btn btn-sm btn-icon icon-hover text-danger" @click="deleteLadderUser(item)"><i class="bx bx-trash"></i></button>
                          </td>
                        </tr>
                      </template>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <template #modal-footer>
            <div class="w-100">
              <b-button
                variant="danger"
                size="sm"
                class="float-right"
                @click="$refs.ladderUsersListModal.hide()"
              >
                Close
              </b-button>
            </div>
          </template>
        </b-modal>
    </section>
</template>


<script>
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
    props:['task', 'users', 'componentName'],
    components:{
        Treeselect
    },
    data(){
        return{
            keyword: "",
            list: [],
            user_ids: [],
            flag:{
                treeselect_updated: false
            },
            compare_user_ids:[],
            ladderUserList: [],
            ladderUserListShow: true,
            ladderUserForm: {
                task_ladder_id: null,
                user_id: null,
                access_type_id: null,
            },
            ladder_user_ids:[],
            ladder_users:[],
        }
    },
    methods:{
        addLadderUser() {
            this.$refs.ladderUsersListModal.show()
        },
        editTaskEmployee: async function(){

            let ref=this;

            let diff=ref.compare_user_ids.filter(row=>!ref.user_ids.includes(row));
            let second_diff=ref.user_ids.filter(row=>!ref.compare_user_ids.includes(row));

            //console.log(diff);

            if(!second_diff.length && !diff.length){
                return;
            }
            
            let url=ref.apiUrl('api/v1/client/ajax/update_task_users');
            let jq=ref.jq();

            //console.log(ref.employee_ids);

            let form_data={
                task_id: ref.task.id,
                user_ids: ref.user_ids
            };

            try{

                let res = await jq.post(url, form_data);
                ref.alert(res.msg);

                this.$emit('task-user-updated');

            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }

        },
        fetch_task_assigned_users: async function(){

            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/task_related_users');
            let jq=ref.jq();

            let qstr={
                task_id: ref.task.id,
            }

            try{

                let res = await jq.get(url, qstr);
                // let data = [];
                ref.user_ids=res.data.user_ids;
                ref.ladder_user_ids=res.data.ladder_user_ids;
                ref.compare_user_ids=res.data.user_ids;
                if(this.users.length && ref.ladder_user_ids.length){
                  this.ladder_user_ids.forEach(el=>{
                    
                    this.users.map((item)=>{
                      if(item.id == el){
                        console.log(item.id+"===");
                        this.ladder_users.push(item);
                      }
                    });
                  })
                }
                // console.log(data);

            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }
            
        }
    },
    mounted(){
      this.fetch_task_assigned_users();
      this.$emit('getName', 'task-users');
      //console.log(this.users);
    },
    created: function(){
        this.setup_urls();
    }
}
</script>

<style scoped>
    .list-group-item:last-child {
        border-bottom: none !important;
    }
    .list-group-item {
        border-top: none !important;
        border-left: none !important;
        border-right: none !important;
        font-size: 12px !important;
        padding: 5px 14px 5px 13px !important;
    }
    .profile{
        margin-right: -6% !important;
    }
    .checkbox-checked{
        font-size: 10px;
        margin-top: 3px;
    }
</style>