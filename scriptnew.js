
let isEditMode = false;

MFTablesCursor.forEach(tableId => {
    const table = document.getElementById(tableId);
    if (!table) return;

    table.addEventListener('keydown', function (e) {
        const input = e.target;
        if (input.tagName !== 'INPUT') return;

        const { key } = e;

        /* =======================
           F2 → Toggle edit mode
        ======================== */
        if (key === 'F2') {
            e.preventDefault();
            isEditMode = !isEditMode;

            if (isEditMode) {
                // place caret at end
                const len = input.value.length;
                input.setSelectionRange(len, len);
            }
            return;
        }

        // 🔓 Edit mode → let browser handle everything
        if (isEditMode) return;

        // Only handle arrow navigation
        if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) return;

        // 🚫 Prevent number increment/decrement
        if (input.type === 'number') {
            e.preventDefault();
        }

        const cell = input.closest('td');
        const row = cell.closest('tr');
        const rowIndex = row.rowIndex;
        const colIndex = cell.cellIndex;

        let targetCell = null;

        switch (key) {
            case 'ArrowRight':
                targetCell = row.cells[colIndex + 1];
                break;
            case 'ArrowLeft':
                targetCell = row.cells[colIndex - 1];
                break;
            case 'ArrowDown':
                if (table.rows[rowIndex + 1])
                    targetCell = table.rows[rowIndex + 1].cells[colIndex];
                break;
            case 'ArrowUp':
                if (table.rows[rowIndex - 1])
                    targetCell = table.rows[rowIndex - 1].cells[colIndex];
                break;
        }

        if (targetCell) {
            const nextInput = targetCell.querySelector('input');
            if (nextInput) {
                nextInput.focus();
                nextInput.select();
            }
        }
    });
});

/* 🔁 Exit edit mode when input loses focus */
document.addEventListener('click', () => {
    isEditMode = false;
});