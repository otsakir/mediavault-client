<script lang="ts">

    function clicked() {
        console.log('clicked')
    }

</script>

<button onclick={clicked} class='p-2 rounded-md bg-black text-white inline-block hover:bg-red-500'>Nested component</button>