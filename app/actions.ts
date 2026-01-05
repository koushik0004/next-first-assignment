'use server';

export interface FormState {
  message: string;
}

export async function sendMessage(previousState: FormState, formData: FormData): Promise<FormState> {
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  // Here you would typically send an email, save to a database, etc.
  // For this example, we'll just log it to the console.
  console.log('Received message:');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Message:', message);
  
  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Check for errors, for example if the message is empty
  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return { message: "Message is required." };
  }

  // Return a success message
  return { message: "Your message has been sent successfully!" };
}
