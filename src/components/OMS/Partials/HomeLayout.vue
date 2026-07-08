<template>
    <section class="login light-style customizer-hide">
      <div class="authentication-wrapper authentication-cover">
        <div class="authentication-inner row m-0">
          <!-- /Left Text -->
          <div class="d-none d-lg-flex col-lg-7 col-xl-8 align-items-center">
            <div class="flex-row text-center mx-auto">
              <img :src="apiUrl('static/frest/assets/img/pages/login-light.png')" alt="Auth Cover Bg color" width="520"
                class="img-fluid authentication-cover-img" data-app-light-img="pages/login-light.png"
                data-app-dark-img="pages/login-dark.png" />
              <div class="mx-auto">
                <h3>Discover our powerful OMS services 🥳</h3>
                <p>
                  Perfectly suited for all corporate organization<br />
                  kick start your next big projects & Applications.
                </p>
              </div>
            </div>
          </div>
          <!-- /Left Text -->
  
          <!-- Login -->
          <div class="d-flex col-12 col-lg-5 col-xl-4 align-items-center authentication-bg p-sm-5 p-4 sign-in-form">
            <slot></slot>
          </div>
          <!-- /Login -->
        </div>
      </div>
    </section>
  </template>
  
  <script>
  
  export default {
    name: 'HomeLayout',
    data: function () {
      return {
        form: {
        }
      };
    },
    methods: {
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
    }
  
  }
  </script>
  
  
  <style scoped>
  @import "../../../static/frest/assets/vendor/css/pages/page-auth.css";
  
  span.input-group-text {
    height: 26px !important;
  }
  </style>