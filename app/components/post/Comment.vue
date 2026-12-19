<script setup lang="ts">
import Giscus from '@giscus/vue'

const { author, giscus } = useAppConfig()
const { giscusCategoryId } = useRuntimeConfig().public
const colorMode = useColorMode()
const path = useContentPath()
const email = computed(() => `mailto:${author.email}?subject=${encodeURIComponent(`博客留言 ${path.value}`)}`)
</script>

<template>
<section id="comments" class="z-comment" aria-labelledby="comments-title">
	<h3 id="comments-title" class="text-creative">
		评论区
	</h3>
	<p>
		{{ giscusCategoryId ? '登录 GitHub 即可留言。' : '评论区暂未开放。' }}
		<a v-if="author.email" :href="email">邮件联系博主</a>
	</p>
	<Giscus
		v-if="giscusCategoryId"
		:repo="giscus.repo"
		:repo-id="giscus.repoId"
		:category="giscus.category"
		:category-id="giscusCategoryId"
		mapping="specific"
		:term="path"
		strict="1"
		reactions-enabled="1"
		input-position="top"
		:theme="colorMode.value === 'dark' ? 'noborder_dark' : 'noborder_light'"
		lang="zh-CN"
		loading="lazy"
	/>
</section>
</template>

<style scoped>
.z-comment {
	margin: 3rem 1rem;

	> h3 {
		font-size: 1.25rem;
	}

	> p {
		margin: 0.5rem 0 1.25rem;
		font-size: 0.9rem;
		color: var(--c-text-2);
	}

	a {
		color: var(--c-primary);

		&:hover {
			text-decoration: underline;
		}
	}
}
</style>
