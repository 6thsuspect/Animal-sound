Option Explicit

Dim shell, fso
Dim projectPath, repoURL, branchName
Dim commitMessage, gitName, gitEmail
Dim result, command

Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

' ====================================
' 1. PROJECT FOLDER
' ====================================
projectPath = InputBox( _
    "Paste your project folder path:", _
    "GitHub Auto Push - Project Folder", _
    shell.CurrentDirectory)

If Trim(projectPath) = "" Then WScript.Quit

If Not fso.FolderExists(projectPath) Then
    MsgBox "Project folder does not exist!", vbCritical
    WScript.Quit
End If

shell.CurrentDirectory = projectPath

' ====================================
' 2. GITHUB REPOSITORY URL
' ====================================
repoURL = InputBox( _
    "Paste your GitHub repository URL:" & vbCrLf & _
    "Example: https://github.com/username/project.git", _
    "GitHub Repository URL")

If Trim(repoURL) = "" Then WScript.Quit

If InStr(1, repoURL, "github.com/", vbTextCompare) = 0 _
Or InStr(repoURL, """") > 0 Or InStr(repoURL, " ") > 0 Then
    MsgBox "Invalid GitHub repository URL!", vbCritical
    WScript.Quit
End If

' ====================================
' 3. BRANCH NAME
' ====================================
branchName = InputBox( _
    "Enter the target branch name:", _
    "GitHub Branch", "main")

If Trim(branchName) = "" Then WScript.Quit

If InStr(branchName, """") > 0 Or _
   InStr(branchName, " ") > 0 Then
    MsgBox "Invalid branch name!", vbCritical
    WScript.Quit
End If

' ====================================
' 4. COMMIT MESSAGE
' ====================================
commitMessage = InputBox( _
    "Enter your commit message:", _
    "Commit Message", "Updated project")

If Trim(commitMessage) = "" Then WScript.Quit

If InStr(commitMessage, """") > 0 Then
    MsgBox "Double quotes are not allowed!", vbCritical
    WScript.Quit
End If

' ====================================
' 5. GIT USERNAME
' ====================================
gitName = InputBox( _
    "Enter your Git username / author name:", _
    "Git Configuration", "Arvind Rawat")

If Trim(gitName) = "" Then WScript.Quit

If InStr(gitName, """") > 0 Then WScript.Quit

' ====================================
' 6. GIT EMAIL
' ====================================
gitEmail = InputBox( _
    "Enter your Git registered email:", _
    "Git Configuration")

If Trim(gitEmail) = "" Then WScript.Quit

If InStr(gitEmail, """") > 0 Or _
   InStr(gitEmail, " ") > 0 Then WScript.Quit

' ====================================
' 7. CHECK GIT
' ====================================
result = shell.Run("cmd /c git --version", 0, True)

If result <> 0 Then
    MsgBox "Git is not installed!", vbCritical
    WScript.Quit
End If

' ====================================
' 8. CONFIRM INPUTS
' ====================================
result = MsgBox( _
    "Please confirm your inputs:" & vbCrLf & vbCrLf & _
    "Project: " & projectPath & vbCrLf & _
    "Repository: " & repoURL & vbCrLf & _
    "Branch: " & branchName & vbCrLf & _
    "Commit: " & commitMessage & vbCrLf & _
    "Git User: " & gitName & vbCrLf & _
    "Git Email: " & gitEmail & vbCrLf & vbCrLf & _
    "Proceed with GitHub push?", _
    vbYesNo + vbQuestion, "Confirm GitHub Push")

If result <> vbYes Then WScript.Quit
' ====================================
' 9. INITIALIZE REPOSITORY FIRST
' ====================================
If Not RunGit("init") Then StopScript

' ====================================
' 10. CONFIGURE GIT USER
' ====================================
If Not RunGit("config user.name """ & gitName & """") Then StopScript
If Not RunGit("config user.email """ & gitEmail & """") Then StopScript

' ====================================
' 11. ADD PROJECT FILES
' ====================================
If Not RunGit("add .") Then StopScript

' ====================================
' 12. COMMIT
' ====================================
If Not RunGit("commit -m """ & commitMessage & """") Then
    MsgBox "Commit failed or no changes to commit." & vbCrLf & _
           "Check Git output.", vbExclamation
    WScript.Quit
End If

' ====================================
' 13. CONFIGURE REMOTE
' ====================================
command = "remote get-url origin >nul 2>&1 && " & _
          "remote set-url origin """ & repoURL & """ || " & _
          "remote add origin """ & repoURL & """"

If Not RunGit(command) Then StopScript

' ====================================
' 14. SET BRANCH
' ====================================
If Not RunGit("branch -M """ & branchName & """") Then StopScript

' ====================================
' 15. PUSH TO GITHUB
' ====================================
If Not RunGit("push -u origin """ & branchName & """") Then
    MsgBox "GitHub push failed!" & vbCrLf & _
           "Check authentication, branch and repository permissions.", _
           vbCritical
    WScript.Quit
End If

MsgBox "PROJECT SUCCESSFULLY PUSHED TO GITHUB!" & vbCrLf & vbCrLf & _
       "Repository: " & repoURL & vbCrLf & _
       "Branch: " & branchName, _
       vbInformation, "GitHub Auto Push"

WScript.Quit

' ====================================
' GIT COMMAND FUNCTION
' ====================================
Function RunGit(arguments)

    Dim exitCode, cmd

    cmd = "cmd.exe /c git " & arguments
    exitCode = shell.Run(cmd, 1, True)

    If exitCode = 0 Then
        RunGit = True
    Else
        MsgBox "Git command failed:" & vbCrLf & _
               arguments & vbCrLf & _
               "Exit code: " & exitCode, _
               vbCritical, "Git Error"
        RunGit = False
    End If

End Function

Sub StopScript()
    WScript.Quit
End Sub
