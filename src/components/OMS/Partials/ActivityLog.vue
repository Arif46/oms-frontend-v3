<template>
    <div>
        <sidebar-form
            id="activity_log"
            :show_sidebar="flag.activity_log"
            v-on:toggle-sidebar="show_modal()"
            >
            <div class="mb-1">
                <h5 class="">
                    <span class="align-middle">Activity Log</span>
                </h5>
            </div>

            <section class="act-logs-section mt-2">
                <ul class="timeline">

                    <li v-if="log_data===null" class="text-center">Loading...</li>
                    <li v-else-if="log_data && !log_data.length" class="text-center">Found no activity log.</li>

                    <template>
                        <li v-for="(row, index) in log_data" :key="index" class="timeline-item timeline-item-transparent" >
                            <span class="timeline-point timeline-point-success"></span>
                            <div class="timeline-event">
                                <div class="timeline-header mb-sm-0 mb-3">
                                    <span class="mb-0" v-html="row.action"></span>
                                    <small class="text-muted" v-html="dNow(row.created_at)"></small>
                                </div>
                                <!-- <p class="mb-0"><b>Subject: </b><small v-html="row.subject"></small></p> -->
                                <p class="mb-0"><small v-html="row.subject"></small></p>
                                <!-- <p class="mb-0 text-muted"><small><b >Description: </b>{{ row.description }}</small></p> -->
                                <small class="text-muted" v-if="row.user"> <i>By  {{ row.user.name }}</i></small>
                            </div>
                        </li>

                    </template>
                </ul>
            </section>
        </sidebar-form>

    </div>
</template>

<script>

// import feather from 'feather-icons';

import SidebarForm from "./SidebarForm";

export default{
    name: 'ActivityLog',
    props: ['log_data'],
    components:{
        SidebarForm,
    },
    data:()=>{
        return {
            flag: {
                activity_log: false,
            }
        };
    },
    methods:{
        show_modal: function(){
            this.flag.activity_log = !this.flag.activity_log;
        },
        // showAgentStudentListActiviyLog: async function () {

        //     this.toggle_modal_agent_student_list_activity_log()
        //     var ref=this;
        //     var jq=ref.jq();
        //     try {
        //         var res = await jq.get(ref.url('api/v1/university/ajax/get_student_list_activity_log'));
        //         this.agentStudentListActivitylog = res.data.data

        //     } catch (err) {
        //         ref.alert(ref.err_msg(err), 'error');
        //     }

        // },
    },
    computed: {
    },
    created: function(){
        this.setup_urls();
    },
    mounted: async function(){
        // feather.replace();
    }
}
</script>
