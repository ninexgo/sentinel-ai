import { redirect } from 'next/navigation'

type Props = {
  params: Promise<{ owner: string; repo: string; prNumber: string }>
}

export default async function ReviewRedirect({ params }: Props) {
  const { owner, repo, prNumber } = await params
  redirect(`https://github.com/${owner}/${repo}/pull/${prNumber}`)
}
