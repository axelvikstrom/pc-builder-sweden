export function ComponentSidebar () 
{
    const categories = [
        "Case",
        "Motherboard",
        "CPU",
        "GPU",
        "RAM",
        "Storage",
        "PSU",
        "Cooling",

    ];

    return (
        <aside className="panel">
            <h2>Components</h2>

            <div className="component-list">
                {categories.map((category) => (
                    <button key={category}>
                        {category}
                    </button>
                ))}
            </div>
        </aside>
    );
}