import os
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# --- CONSTANT DATASET BOOTSTRAPPER ---
def ensure_dataset_exists():
    filename = "raw_skills.csv"
    if not os.path.exists(filename):
        print("[💾] Dataset 'raw_skills.csv' not found. Generating default repository...")
        data = {
            "Job_Role": [
                "Data Scientist", 
                "DevOps Engineer", 
                "Backend Developer", 
                "Frontend Developer", 
                "Cybersecurity Analyst",
                "System Administrator"
            ],
            "Required_Skills": [
                "Python, SQL, Machine Learning, Data Analysis, Statistics, Pandas",
                "AWS, Docker, Kubernetes, CI/CD, Automation, Linux, Git, Jenkins",
                "Java, Python, SQL, APIs, Node.js, Databases, Express, Spring Boot",
                "JavaScript, HTML, CSS, React, Vue, Web Design, Frontend Development",
                "Network Security, Firewalls, Cryptography, Linux, Pentesting, Ethical Hacking",
                "Linux, Windows Server, Automation, Bash, Cloud Computing, SysAdmin, Network"
            ]
        }
        df = pd.DataFrame(data)
        df.to_csv(filename, index=False)
        print(f"[✅] Generated {filename} successfully with reference domains.\n")

def main():
    print("=============================================")
    print("      DECODELABS DIGITAL MATCHMAKER v1.0     ")
    print("   Initializing Project 3: Tech Recommender  ")
    print("=============================================\n")

    # Ensure raw_skills.csv is present
    ensure_dataset_exists()

    # 1. INGESTION PHASE
    df = pd.read_csv("raw_skills.csv")
    print(f"[📖] Ingested database containing {len(df)} professional job profiles.")
    
    print("\n--- ENTER USER INITIAL ONBOARDING SURVEY ---")
    print("Please supply at least THREE historical skills/interests to bypass Cold Start.")
    
    user_inputs = []
    for i in range(1, 4):
        skill = input(f"Enter corporate skill/interest element #{i}: ").strip()
        user_inputs.append(skill)
        
    # Combine user inputs into a unified text document state
    user_profile_text = " ".join(user_inputs)
    print(f"\n[📥] Target Ingestion Document Generated: '{user_profile_text}'")

    # 2. VECTORIZATION & FEATURE EXTRACTION PHASE (TF-IDF)
    # Combine dataset items and user profile to establish a identical vocabulary space
    corpus = list(df["Required_Skills"]) + [user_profile_text]
    
    vectorizer = TfidfVectorizer(stop_words='english')
    tfidf_matrix = vectorizer.fit_transform(corpus)
    
    # Separate the item data vectors from the newly ingested user profile vector
    item_vectors = tfidf_matrix[:-1]
    user_vector = tfidf_matrix[-1]
    print("[🧼] Vocabulary space mapped. Logarithmic TF-IDF damping weights applied.")

    # 3. SCORING PHASE (Cosine Similarity Engine)
    print("[⚙️] Processing angular alignment against dataset records...")
    similarity_scores = cosine_similarity(user_vector, item_vectors).flatten()

    # Map scores back to job roles
    df["Similarity_Score"] = similarity_scores

    # 4. SORTING & FILTERING PHASE (Top-N Collection)
    print("[✂️] Truncating output array to prevent choice overload...")
    ranked_recommendations = df.sort_values(by="Similarity_Score", ascending=False)
    top_3 = ranked_recommendations.head(3)

    print("\n=============================================")
    print("          TOP-3 RECOMMENDED CAREER PATHS      ")
    print("=============================================")
    for index, row in top_3.iterrows():
        match_percentage = row["Similarity_Score"] * 100
        print(f"🎯 Role: {row['Job_Role']:<22} | Match Metric: {match_percentage:>6.2f}%")
        print(f"📚 Extracted Tags Matrix: {row['Required_Skills']}\n")
    print("=============================================")
    print("Recommendation Stream Completed Successfully.")

if __name__ == "__main__":
    main()