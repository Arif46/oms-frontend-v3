<template>
<section class="logout">
  <main-layout>
      <div class="container">
        <div class="row">
          <div class="col">
            <h3 class="text-center text-primary">
              Logging Out...
            </h3>
          </div>
        </div>
      </div>
  </main-layout>
</section>
</template>

<script>
import MainLayout from './Partials/MainLayout.vue';

export default{
	name: 'Logout',
	components:{
		MainLayout
	},
	data:()=>{
		return {};
	},
	methods:{
		logout: async function(){

      var ref=this;
      var jq=ref.jq();
      var url=ref.apiUrl('api/v1/client/logout');

      try{
          await jq.post(url);
      }catch(err){
          console.log(err);
      }

      ref.$store.commit('setApiToken', null);
      ref.$store.commit('siteInfo', { key: 'auth_user', val: null });
      ref.$store.commit('siteInfo', { key: 'company', val: null });
      this.$store.commit('setDropdowns', {});

      localStorage.removeItem('api_token');
			ref.$router.push('/');

		}
	},
  created: function(){
    this.setup_urls();
  },
	mounted: function(){
		this.logout();
	}
}
</script>
