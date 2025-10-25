export default async function Search({ searchParams }: {
    searchParams: { key?: string }
}) {
    const param = await searchParams;
    return (
        <div>
            <p>Hello wellcom to search page</p>
            <p>{param.key}</p>
        </div>
    )
}