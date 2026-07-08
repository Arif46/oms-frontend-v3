<template>
    <section slot="pdf-content">
    <!--
        Divide your content into section, this pdf-item will
        be the element that it's content will not be separated
        in the paginating process. ex. <h4> and <span> wont be separated.
    -->
    <section class="pdf-item">
        <h4>
            Title
        </h4>
 
        <span>
            Value
        </span>
    </section>
 
    <!--
        All other pdf-item will be separated in the pagination process,
        depending on paginate-elements-by-height prop.
    -->
    <section class="pdf-item">
        <h4>
            Title
        </h4>
 
        <span>
            Value
        </span>
    </section>
 
    <!--
        If you have any image with a remote source
        set html2canvas.useCORS to true, although it is set to true by default
        Ex.
        html2canvas: {
            useCORS: true
        }
    -->
    <section class="pdf-item">
        <!-- <img src="http://clipart-library.com/images/pio5xq9BT.png"> -->
        <img :src="remotLinkImage" width="500">
        <!-- <img :src="imageUrl" width="500"> -->
    </section>
</section>
</template>

<script>
export default {
    name: 'PdfContent',
    props: ['employeeItemInfo', 'imageUrl'],
    data () {
        return {
            remotLinkImage: require('../../../../static/frest/assets/img/backgrounds/1.jpg')
        }
    },
    computed: {
        // imageUrl: async function () {
        //     console.log('this.auth_user.avatar', this.auth_user.avatar)
        //     const base64Image = await getBase64ImageFromURL(this.auth_user.avatar)
        //     console.log('base64Image', base64Image)
        //     return base64Image
        // }
    }
}
</script>