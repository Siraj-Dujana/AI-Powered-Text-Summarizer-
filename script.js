// What Does This Code Do?
// ✅ Sends a text to Hugging Face’s AI to summarize it.
// ✅ Gets the shortened version of the text.
// ✅ Prints the summary in the console.


async function query(data) {
    const response = await fetch(
		"https://api-inference.huggingface.co/models/facebook/bart-large-cnn",
		{
            headers: {
                Authorization: "Bearer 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",
				"Content-Type": "application/json",
			},
			method: "POST",
			body: JSON.stringify(data),
		}
	);
	const result = await response.json();
	return result;
}

function summarize(){
    let pera=document.getElementById('pera');
    let text=document.getElementById('text').value.trim();
    query({inputs:text,}).then((response) => {
        pera.innerText=response[0].summary_text;
    });
}




// input:
// A computer is an advanced electronic device that processes data and performs various tasks based on a set of instructions provided by software programs. It consists of hardware components such as the central processing unit (CPU), memory, storage devices, input devices like keyboards and mice, and output devices like monitors and printers. Computers operate using binary code, a system of 0s and 1s, which allows them to execute complex calculations, store vast amounts of data, and perform a wide range of functions efficiently. Over time, computers have evolved from large, room-sized machines to compact and powerful devices such as laptops, tablets, and smartphones. They are used in nearly every aspect of modern life, including education, business, healthcare, entertainment, and scientific research. The internet, which connects computers globally, has further revolutionized how people communicate, access information, and conduct business. With advancements in artificial intelligence, machine learning, and quantum computing, computers continue to shape the future, making tasks more automated and improving efficiency across industries. Despite their benefits, computers also pose challenges, such as cybersecurity threats, data privacy concerns, and the digital divide between those who have access to technology and those who do not. Nevertheless, computers remain an essential part of daily life, driving innovation and transforming how people interact with the world.



// result:
// A computer is an advanced electronic device that processes data and performs various tasks based on a set of instructions provided by software programs. It consists of hardware components such as the central processing unit (CPU), memory, storage devices, input devices like keyboards and mice, and output devices like monitors and printers. Computers operate using binary code, a system of 0s and 1s, which allows them to execute complex calculations.