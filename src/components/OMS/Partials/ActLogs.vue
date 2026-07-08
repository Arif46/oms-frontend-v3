<template>
<section class="act-logs-section mt-2">
    <ul class="timeline">

        <li v-if="act_logs===null" class="text-center">Loading...</li>
        <li v-else-if="act_logs && !act_logs.length" class="text-center">Found no activity log.</li>

        <template v-for="(row, index) in act_logs">

            <li class="timeline-item timeline-item-transparent" >
                <span class="timeline-point timeline-point-success"></span>
                <div class="timeline-event">
                    <div class="timeline-header mb-sm-0 mb-3">
                        <span class="mb-0" v-html="row.action"></span>
                        <small class="text-muted" v-html="row.created_at"></small>
                    </div>
                    <small v-html="row.subject"></small>
                    <br>
                    <small class="text-muted"> <i>By  {{ row.creator_name }}</i></small>
                </div>
            </li>

        </template>

        <!-- <li class="timeline-item timeline-item-transparent">
            <span class="timeline-point timeline-point-success"></span>
            <div class="timeline-event">
                <div class="timeline-header mb-sm-0 mb-3">
                    <span class="mb-0">Design Review</span>
                    <small class="text-muted">29 Sep 2022</small>
                </div>
                <small>
                    Weekly review of freshly prepared design for our new
                    application.
                </small>
                <br>
                <small class="text-muted"> <i>By  Md. Asraful islam</i></small>
            </div>
        </li>

        <li class="timeline-item timeline-item-transparent">
            <span class="timeline-point timeline-point-success"></span>
            <div class="timeline-event">
                <div class="timeline-header mb-sm-0 mb-3">
                    <span class="mb-0">Design Review</span>
                    <small class="text-muted">29 Sep 2022</small>
                </div>
                <small>
                    Weekly review of freshly prepared design for our new
                    application.
                </small>
                <br>
                <small class="text-muted"> <i>By  Md. Asraful islam</i></small>
            </div>
        </li>

        <li class="timeline-item timeline-item-transparent">
            <span class="timeline-point timeline-point-success"></span>
            <div class="timeline-event">
                <div class="timeline-header mb-sm-0 mb-3">
                    <span class="mb-0">Design Review</span>
                    <small class="text-muted">29 Sep 2022</small>
                </div>
                <small>
                    Weekly review of freshly prepared design for our new
                    application.
                </small>
                <br>
                <small class="text-muted"> <i>By  Md. Asraful islam</i></small>
            </div>
        </li>

        <li class="timeline-item timeline-item-transparent">
            <span class="timeline-point timeline-point-success"></span>
            <div class="timeline-event">
                <div class="timeline-header mb-sm-0 mb-3">
                    <span class="mb-0">Design Review</span>
                    <small class="text-muted">29 Sep 2022</small>
                </div>
                <small>
                    Weekly review of freshly prepared design for our new
                    application.
                </small>
                <br>
                <small class="text-muted"> <i>By  Md. Asraful islam</i></small>
            </div>
        </li>

        <li class="timeline-item timeline-item-transparent">
            <span class="timeline-point timeline-point-success"></span>
            <div class="timeline-event">
                <div class="timeline-header mb-sm-0 mb-3">
                    <span class="mb-0">Design Review</span>
                    <small class="text-muted">29 Sep 2022</small>
                </div>
                <small>
                    Weekly review of freshly prepared design for our new
                    application.
                </small>
                <br>
                <small class="text-muted"> <i>By  Md. Asraful islam</i></small>
            </div>
        </li> -->

    </ul>
</section>
</template>

<script>
export default {
    name: 'ActLogs',
    props:['qstr'],
    data(){
        return {
            act_logs: null
        };
    },
    methods:{

        fetch_act_logs: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/get_formatted_act_logs');

            ref.wait_me(".act-logs-section");

            try{

                let res=await jq.get(url, ref.qstr);
                ref.act_logs=res.data.act_logs;

            }catch(error){
                //ref.alert(ref.err_msg(error), 'error');
                console.log(error);
            }finally{
                ref.wait_me(".act-logs-section", 'hide');
            }

        }

    },
    created: function(){
        this.setup_urls();
    },
    mounted: function(){
        this.fetch_act_logs();
    }
}
</script>

<style scoped>

.timeline::before {
    border-left: unset;
}

.timeline .timeline-item {
    padding-left: 2rem;
}

.timeline .timeline-item .timeline-event {
    padding: .75rem 1rem;
}

.timeline{
    overflow-y: auto;
    padding: 10px;
    max-height: 400px;
    scrollbar-color: #d4aa70 #e4e4e4;
    scrollbar-width: thin;
}

.timeline::-webkit-scrollbar {
  width: 6px;
}

.timeline::-webkit-scrollbar-track {
  background-color: #e4e4e4;
  border-radius: 100px;
}

.timeline::-webkit-scrollbar-thumb {
  border-radius: 100px;
  background-color: #95acec;
  box-shadow: inset 2px 2px 5px 0 rgba(#fff, 0.5);
}

</style>
