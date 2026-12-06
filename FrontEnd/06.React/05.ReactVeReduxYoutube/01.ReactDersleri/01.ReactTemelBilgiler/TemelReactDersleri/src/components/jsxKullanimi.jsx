
function jsxKullanimi() {
    let isimler = [
        "a_1",
        "a_2",
        "a_3",
        "a_4"
    ]

    return (
        <div>
            {
                isimler.map((isim, index) => (
                    <div key={index}>{isim}</div>
                ))
            }
        </div>
    )
}

export default jsxKullanimi