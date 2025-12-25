let prompt = document.getElementById('prompt');
let form    = document.getElementById('form');
let output  = document.getElementById('output');

const flash = (message, level) => {
    alerts.innerHTML += `
        <div>
            <strong>${message}</strong>
            <br>
            <br>
        </div>
    `;
};

form.addEventListener('submit', e => {
	e.preventDefault();

	fetch('/', {
		method: 'POST',
		body: JSON.stringify({
			prompt: prompt.value
		}),
		headers: {'Content-Type': 'application/json'}
	}).then(resp => {
		return resp.json();
	}).then(resp => {
        result = resp.message.toString();
        console.log(result);
		if (result.includes('wrong')) {
            flash(result, 'danger');

            setTimeout(() => {
                document.getElementById('closeAlert').click();
            }, 2000);

            return;
        }
        
        flash(result, 'success');

        setTimeout(() => {
            document.getElementById('closeAlert').click();
        }, 2000);
            
        output.value = result;
        
    })
});
