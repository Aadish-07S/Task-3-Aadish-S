def main():
    # 1. KNOWLEDGE BASE: Dictionary with 5+ intents (O(1) Direct Access)
    responses = {
        "hello": "Hi there! Welcome to DecodeLabs. How can I assist you today?",
        "hi": "Hello! Hope you're having a productive day.",
        "help": "I can assist you with system status, project updates, or company FAQs.",
        "status": "All systems are fully operational. Logic Engine is running at 100%.",
        "who are you": "I am a deterministic, rule-based AI guardrail interface.",
        "bye": "Goodbye! Have a wonderful day ahead!"
    }
    
    print("====================================================")
    print("DecodeLabs Rule-Based AI Chatbot v1.0 [Operational]")
    print("Type 'exit' or 'quit' to terminate the session.")
    print("====================================================\n")
    
    # 2. INPUT LOOP: Continuous 'while' cycle
    while True:
        # Get raw user feed
        raw_input = input("You: ")
        
        # 3. SANITIZATION: Handle case conversions and trailing whitespaces
        clean_input = raw_input.lower().strip()
        
        # 4. EXIT STRATEGY: Clean break command execution
        if clean_input in ['exit', 'quit']:
            print("Chatbot: Terminating session. Goodbye!")
            break
            
        # 5. FALLBACK: Atomic operation combining dictionary lookup + default response
        reply = responses.get(clean_input, "Chatbot: I do not understand that command. (Fallback Activated)")
        
        print(f"{reply}\n")

if __name__ == "__main__":
    main()