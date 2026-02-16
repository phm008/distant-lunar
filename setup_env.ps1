# This script sets up the PATH environment variable for the current session

# Add Node.js to PATH if it exists in the default location
$nodePath = "C:\Program Files\nodejs"
if (Test-Path $nodePath) {
    echo "Adding Node.js to PATH..."
    $env:Path += ";$nodePath"
} else {
    echo "Warning: Node.js not found in default location ($nodePath)"
}

# Add Python Scripts to PATH if virtual env exists
$venvScripts = "$PSScriptRoot\backend\venv\Scripts"
if (Test-Path $venvScripts) {
    echo "Adding Python Scripts to PATH..."
    $env:Path += ";$venvScripts"
}

echo "Environment setup complete!"
echo "Current PATH includes:"
echo $env:Path.Split(';')[-1..-5] # Show last 5 to confirm
