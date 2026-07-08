<template>
    <section>
        <div class="container-fluid">
            <div class="row">
                <div class="col-md-12">
                    <button v-if="step != 1" class="back-btn" @click="backStep()">
                        <i class="fa fa-angle-left"></i>
                        Back
                    </button>
                </div>
            </div>
            <div class="row">
                <div v-if="step === 1" class="col-md-12 d-flex p-5">
                    <div class="col-md-6 basic-first-step">
                        <p>Nice to meet you {{ auth_user.name }}</p>
                        <h4>What industry you are in?</h4>
                        <treeselect
                            :options="options"
                            :value="label"
                            placeholder="Select Your Company Name"
                            v-model="basic_infos.company_type_id"
                        />
                        <button class="btn-right btn btn-success mt-3" @click="storeBasicInfo(2, '')">
                            Next
                            <i class="fa fa-angle-right"></i>
                        </button>
                    </div>
                    <div class="col-md-6 text-center">
                        <img
                            :src="
                                apiUrl(
                                    'static/frest/assets/img/pages/register-light.png'
                                )
                            "
                            alt="Auth Cover Bg color"
                            width="400"
                            class="img-fluid authentication-cover-img"
                            data-app-light-img="pages/register-light.png"
                            data-app-dark-img="pages/register-dark.png"
                        />
                        <!-- <p class="img-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
                            Repellat expedita, exercitationem similique soluta non eius 
                            tempora ab a quas eos?
                        </p> -->
                    </div>
                </div>
                <div v-if="step === 2" class="col-md-12 d-flex p-5">
                    <div class="col-md-6 basic-first-step">
                        <h4>What is your job role?</h4>
                        <input type="text" name="role" v-model="basic_infos.designation" placeholder="Enter Job Role" class="form-control">
                        <button class="btn-right btn btn-success mt-3" @click="storeBasicInfo(3, 'store_user_designation')">
                            Next
                            <i class="fa fa-angle-right"></i>
                        </button>
                    </div>
                    <div class="col-md-6 text-center">
                        <img
                            :src="
                                apiUrl(
                                    'static/frest/assets/img/pages/register-light.png'
                                )
                            "
                            alt="Auth Cover Bg color"
                            width="400"
                            class="img-fluid authentication-cover-img"
                            data-app-light-img="pages/register-light.png"
                            data-app-dark-img="pages/register-dark.png"
                        />
                        <!-- <p class="img-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
                            Repellat expedita, exercitationem similique soluta non eius 
                            tempora ab a quas eos?
                        </p> -->
                    </div>
                </div>
                <div v-if="step === 3" class="col-md-12 d-flex p-5">
                    <div class="col-md-6 basic-first-step">
                        <h4>What is your company's name?</h4>
                        <input type="text" class="form-control" v-model="basic_infos.company_name" name="name" placeholder="Enter Compnay Name">
                        <button class="btn-right btn btn-success mt-3" @click="storeBasicInfo(4, '')">
                            Next
                            <i class="fa fa-angle-right"></i>
                        </button>
                    </div>
                    <div class="col-md-6 text-center p-5 d-block">
                        <img
                            :src="
                                apiUrl(
                                    'static/frest/assets/img/pages/register-light.png'
                                )
                            "
                            alt="Auth Cover Bg color"
                            width="400"
                            class="img-fluid authentication-cover-img"
                            data-app-light-img="pages/register-light.png"
                            data-app-dark-img="pages/register-dark.png"
                        />
                        <!-- <hr>
                        <p class="img-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                            Animi consequuntur nam ipsa possimus perspiciatis consectetur ipsum molestiae. Velit temporibus laudantium sint dignissimos accusantium officia ut molestiae minima et maxime eveniet dolor dicta laboriosam suscipit explicabo, omnis voluptas recusandae officiis. 
                            Iusto velit corrupti tempore culpa aliquid necessitatibus, tempora inventore aperiam ut.
                        </p>
                        <hr>
                        <p>
                            <span>Company Name</span>
                            <br>
                            <span>Designation</span>
                            <br>
                            <span>Signature</span>
                        </p> -->
                    </div>
                </div>
                <div v-if="step === 4" class="col-md-12 d-flex p-5">
                    <div class="col-md-6 basic-first-step">
                        <h4 style="margin-left: 21px;">How many people work at you company?</h4>
                        <div class="row">
                                <div class="col-md-4 text-center mb-3" v-for="(item, index) in list.company_sizes" :key="index">
                                    <button :class="basic_infos.company_size_id === item.id ? 'box-border':''"  @click="getBtnValue(item.id)" type="button" class="box-css">{{item.name}}</button>
                                </div>
                        </div>
                        <button class="btn-right btn btn-success mt-3" @click="storeBasicInfo(5, '')">
                            Submit
                            <i class="fa fa-angle-right"></i>
                        </button>
                    </div>
                    <div class="col-md-6 text-center">
                        <img
                            :src="
                                apiUrl(
                                    'static/frest/assets/img/pages/register-light.png'
                                )
                            "
                            alt="Auth Cover Bg color"
                            width="400"
                            class="img-fluid authentication-cover-img"
                            data-app-light-img="pages/register-light.png"
                            data-app-dark-img="pages/register-dark.png"
                        />
                        <!-- <p class="img-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
                            Repellat expedita, exercitationem similique soluta non eius 
                            tempora ab a quas eos?
                        </p> -->
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
<script>
import Treeselect from '@riophae/vue-treeselect'
// import the styles
import '@riophae/vue-treeselect/dist/vue-treeselect.css'

export default {
    components: { Treeselect },
    data() {
        return{
            step: 1,
            btn_visible: true,
            list: {
                company_types: null,
                company_sizes: null,
            },
            basic_infos:{
                company_type_id: null,
                company_size_id: null,
                company_name: '',
                designation: ''
            },
            options:[],
            label: null
        }
    },
  created: function(){
    this.setup_urls();
  },
  mounted() {
      this.init_data();
  },
  methods:{
    storeBasicInfo: async function (val, path) {
        var ref = this;
        let path_value = path ? path : 'store_basic_info_data'
        var url = ref.apiUrl("api/v1/client/ajax/"+path_value);
        var jq = ref.jq();

        try {
            let res = await jq.post(url, this.basic_infos);
            this.step = val;
            // this.label = res.data.data.name
            ref.alert(res.msg);
            if (this.step === 5) {
                this.$router.push({name: 'Dashboard'});
            }
        } catch (err) {
            ref.alert(ref.err_msg(err), "error");
        }
    },
    init_data: async function () {
        var ref = this;
        var url = ref.apiUrl("api/v1/client/ajax/basic_info_init_data");
        var jq = ref.jq();

        try {
            let res = await jq.get(url);
            ref.list.company_sizes = res.data.company_sizes
            res.data.company_types.map((item)=>{
                let obj = {
                    id: item.id,
                    label: item.name
                }
                this.options.push(obj);
            })
            this.label = null
            this.basic_infos = res.data.company
            this.basic_infos.designation = res.data.user_info.designation
        } catch (err) {
            ref.alert(ref.err_msg(err), "error");
        }
    },
    backStep(){
        if (this.step != 1) {
            this.step = this.step -1;
        }else{
            return;
        }
    },
    getBtnValue (id) {
        this.basic_infos.company_size_id = id;
    }
  },
  computed:{
    auth_user: function(){
        return this.$store.state.site.auth_user;
    }
  }
}
</script>
<style scoped>
    .basic-first-step{
        padding: 7% !important;
    }
    .img-text{
        margin: 0 35px 0px 35px !important;
    }
    .box-css{
        border: 1px solid #ddd;
        padding: 20px;
        width: 92%;
    }
    .back-btn{
        width: 10%;
        margin-left: 7%;
        margin-top: 1%;
        border: none !important;
        background: none;
    }
    .btn-right{
        float:right;
    }
    .box-border{
        border: 1px solid green;
        background: greenyellow;
    }
    @import "../../static/frest/assets/vendor/css/pages/page-auth.css";
    @import "../../static/frest/assets/vendor/libs/bs-stepper/bs-stepper.css";
</style>
