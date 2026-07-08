<template>
<main-layout>
    
</main-layout>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";

export default {
    name: 'Permissions',
    components:{
        MainLayout
    },
    data(){
        return {

        };
    },
    mounted: function(){
        console.log(this.$store.state.site.user_permissions);
        console.log(this.has_permission('show_dashboard'));
    }
}
</script>