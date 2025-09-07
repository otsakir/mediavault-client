<script lang='ts'>

    const {data} = $props()

</script>

this is the buckets page.

buckets: {data.buckets}

<ul>
    {#each data.buckets as bucket}
        <li>{bucket.title} - {bucket.description}</li>
    {/each}

</ul>