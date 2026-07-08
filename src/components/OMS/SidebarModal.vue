<template>
    <b-sidebar
        ref="bSidebar"
        id="sidebar-backdrop"
        :bg-variant="'white'"
        :width="width ? width : '500px'"
        backdrop
        shadow
        right
        :visible="visible"
        >
        <template #header="{ hide }">
            <div class="row p-2">
                <div class="col"><strong class="me-auto font-size-18">{{ title }}</strong></div>
                <div class="col-md-1 text-right"><i @click="hide" class="fa fa-times-circle font-size-22 hand cross_button_design text-danger"></i></div>
            </div>
        </template>
        
        <slot></slot>
        <div class="mt-2 border-bottom"></div>
    </b-sidebar>
</template>

<script>

export default {
    name: 'SidebarModal',
    props: ['refProps', 'title', 'width'],
    components: {
        // XIcon
    },
    data() {
        return {
            showModal: false,
            visible: false,
        }
    },
    methods: {
        showSidebar: function () {
            this.$refs.bSidebar.show()
        },
        hideSidebar: function () {
            this.$refs.bSidebar.hide()
        }
    }
}
</script>

<style scoped>
.sidebar-div {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 999;
}

.overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 1;
    background: #66666663;
    z-index: 999;
    transition: 1s ease;
}

.sidebar-form {
    /* float: right; */
    height: 100% !important;
    position: fixed !important;
    top: 0px !important;
    right: 0px !important;
    z-index: 999999;
    background: #fff;
    padding: 20px;
    box-shadow: 5px 5px 20px -5px #000;
    /* width: 50%; */
    /* transition: transform 2s;
         */
}

.cross_button_design {
    position: absolute;
    top: 5px;
    right: 15px;
    z-index: 99999;
}

.scrollbar_design {
    /* width: 100%; */
    height: auto;
    overflow-y: auto;
    /* overflow-x: hidden; */
}

.scrollbar_design::-webkit-scrollbar-track {
    -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
    background-color: #F5F5F5;
    border-radius: 10px;
}

.scrollbar_design::-webkit-scrollbar {
    width: 10px;
    background-color: #F5F5F5;
}

.scrollbar_design::-webkit-scrollbar-thumb {
    background-color: #047EAF;
    border-radius: 10px;
    background-image: -webkit-linear-gradient(0deg, rgba(255, 255, 255, 0.5) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.5) 50%, rgba(255, 255, 255, 0.5) 75%, transparent 75%, transparent)
}
</style>
