import numpy as np
import pandas as pd
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import confusion_matrix, f1_score, accuracy_score

def main():
    print("=============================================")
    print("DecodeLabs Supervised Learning Engine v1.0")
    print("Initializing Project 2: Iris Classification")
    print("=============================================\n")

    # 1. INPUT: Load and inspect the historical dataset
    iris = load_iris()
    X = iris.data  # The 4 geometric measurements
    y = iris.target  # The flower species labels (0, 1, 2)
    
    print(f"[📊] Raw Data Loaded: {X.shape[0]} samples with {X.shape[1]} dimensional features.")
    print(f"[🌸] Target Target Classes: {list(iris.target_names)}\n")

    # 2. STRUCTURAL INTEGRITY: Shuffle and split data (80% Train, 20% Test)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    print(f"[🔄] Data Split Executed: Training set = {X_train.shape[0]} | Testing set = {X_test.shape[0]}")

    # 3. THE GATEKEEPER RULE: Scale the features (Mean = 0, Variance = 1)
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    print("[🧼] Feature scaling complete using StandardScaler.\n")

    # 4. PROCESS: Instantiate, fit, and predict using KNN (K=5)
    print("[⚙️] Building K-Nearest Neighbors Classifier...")
    model = KNeighborsClassifier(n_neighbors=5)  # Build the frame
    
    print("[🧠] Fitting the model (Deriving structural logic from data history)...")
    model.fit(X_train_scaled, y_train)  # Memorize the map
    
    print("[🔮] Executing test sample predictions...")
    predictions = model.predict(X_test_scaled)  # Apply logic
    print("Predictions complete!\n")

    # 5. OUTPUT VALIDATION: Deconstructing the accuracy mirage
    acc = accuracy_score(y_test, predictions)
    f1 = f1_score(y_test, predictions, average='macro')
    matrix = confusion_matrix(y_test, predictions)

    print("=============================================")
    print("             METRICS & EVALUATION            ")
    print("=============================================")
    print(f"Overall Model Accuracy : {acc * 100:.2f}%")
    print(f"Macro F1 Score         : {f1:.4f}")
    print("\n[📊] Confusion Matrix Grid:")
    print(matrix)
    print("=============================================")
    print("Pipeline Execution Terminated Successfully.")

if __name__ == "__main__":
    main()