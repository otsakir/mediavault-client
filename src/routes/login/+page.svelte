<script lang='ts'>


    let {form} = $props()


</script>


<div class='flex h-screen'>

    <div class='m-auto w-[400px] bg-teal-100 rounded-md p-8'>
        <h1 class='text-4xl mb-4'>Login</h1>
        <h2 class='text-xl mb-8'>MediaVault community content</h2>
        <form method='POST'>
            <div class='flex flex-col mb-2'>
                <label for='username'>Username</label>
                <input class='rounded-sm' name='username' id='username' value={form?.username ?? ''}/>
            </div>

            <div class='flex flex-col mb-2'>
                <label for='password'>Password</label>
                <input class='rounded-sm' type='password' name='password' id='password'/>
            </div>

            <div class='mb-8'>
                {#if form?.error}
                    <p class='text-xs text-red-300'>{form.error}</p>
                {/if}
            </div>

            <button class='bg-teal-500 rounded-md hover:bg-teal-300 p-2' type="submit">Login</button>
        </form>
        </div>
</div>