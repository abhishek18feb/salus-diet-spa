export default function UploadPage() {
    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-4">Upload Food Reference PDFs</h1>
            <form className="flex flex-col gap-4 bg-white p-6 rounded-xl shadow" encType="multipart/form-data">
                <input type="file" className="border p-2 rounded" accept="application/pdf" />
                <button className="bg-purple-600 text-white py-2 rounded">Upload PDF</button>
            </form>
        </main>
    )
}