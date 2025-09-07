<script lang="ts">
    
import {page} from '$app/state'
let {children} = $props()

</script>


<div class='p-4 flex items-center justify-between'>
    <div class='text-3xl font-semibold'>Header</div>
    <nav class='flex gap-4 mr-4'>
        <a class={page.route.id==="/app/buckets"  ? 'underline': 'hover:underline'} href='/app/buckets'>Buckets</a>
        <a class={page.route.id==="/app/account"  ? 'underline': 'hover:underline'} href='/app/account'>Account</a>
    </nav>
</div>


<div class='container mx-auto min-h-screen bg-red-500'>
    {@render children?.()}
</div>