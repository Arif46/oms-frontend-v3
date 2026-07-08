<template>
  <section class="dashboard">
    <main-layout>
      <div class="container-fluid d-flex justify-content-center align-items-center 100vh">
        <div class="row justify-content-center">
            <div class="">
                <div class="text-center connecting">
                    <h1>Connecting with Google</h1>
                </div>
            </div>
        </div>
      </div>
    </main-layout>
  </section>
</template>
  
  <script>
import MainLayout from "./Partials/MainLayout.vue";

export default {
  name: "Connect with Google",
  components: { MainLayout },
  metaInfo: {
    titleTemplate: "Connect with Google",
  },

  methods: {
    authorizecalendar: async function () {
      var ref = this;
      var jq = ref.jq();
      const queryParams = this.$route.query;
      ref.wait_me('.connecting');
      try {
        let res = await jq.get(
          ref.apiUrl("api/v1/client/auth/google/callback"),
          queryParams
        );
        this.alert(res.msg);
        ref.$router.push("/dashboard");
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
        ref.$router.push("/dashboard");
      }
      
    },
  },
  created: function () {
    this.setup_urls();
    this.authorizecalendar();
  },
};
</script>