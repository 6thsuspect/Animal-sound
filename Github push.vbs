Option Explicit

Dim shell, fso
Dim projectPath, repoURL, branchName
Dim commitMessage, gitName, gitEmail
Dim result, headExists, diffCode, tempFile, msgFile, remoteExists

Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

' ==========================================
' DEFAULT GITHUB CONFIGURATION
' ==========================================

gitName = "Arvind Singh Rawat"
gitEmail = "arvindrawat400@gmail.com"

' ==========================================
' 1. CHECK GIT INSTALLATION
' ==========================================

If RunGitQuiet("--version") <> 0 Then
    MsgBox "Git is not installed or not available in PATH." & vbCrLf & _
           "Install Git for Windows first.", _
           vbCritical, "GitHub Auto Push"
    WScript.Quit
End If

' ==========================================
' 2. PROJECT FOLDER INPUT
' ==========================================

projectPath = InputBox( _
    "Paste your local project folder path:" & vbCrLf & vbCrLf & _
    "Example: D:\Projects\Animal-sound", _
    "GitHub Auto Push - Project Folder", _
    shell.CurrentDirectory)

projectPath = Trim(projectPath)

If projectPath = "" Then WScript.Quit

If Not fso.FolderExists(projectPath) Then
    MsgBox "Project folder does not exist!", vbCritical
    WScript.Quit
End If

shell.CurrentDirectory = projectPath

' ==========================================
' 3. GITHUB REPOSITORY URL INPUT
' ==========================================

repoURL = InputBox( _
    "Paste your GitHub repository URL:" & vbCrLf & vbCrLf & _
    "Example:" & vbCrLf & _
    "https://github.com/6thsuspect/Animal-sound.git", _
    "GitHub Repository URL")

repoURL = Trim(repoURL)

If repoURL = "" Then WScript.Quit

If InStr(1, repoURL, "github.com/", vbTextCompare) = 0 _
Or InStr(repoURL, """") > 0 _
Or InStr(repoURL, " ") > 0 Then

    MsgBox "Invalid GitHub repository URL!", vbCritical
    WScript.Quit

End If

' ==========================================
' 4. BRANCH NAME INPUT
' ==========================================

branchName = InputBox( _
    "Enter GitHub branch name:", _
    "Branch Name", "main")

branchName = Trim(branchName)

If branchName = "" Then WScript.Quit

If InStr(branchName, """") > 0 _
Or InStr(branchName, " ") > 0 Then

    MsgBox "Invalid branch name!", vbCritical
    WScript.Quit

End If

' ==========================================
' 5. COMMIT MESSAGE INPUT
' ==========================================

commitMessage = InputBox( _
    "Enter commit message:", _
    "Commit Message", _
    "Updated project")

commitMessage = Trim(commitMessage)

If commitMessage = "" Then WScript.Quit

If InStr(commitMessage, """") > 0 Then
    MsgBox "Double quotes are not allowed in commit message.", vbCritical
    WScript.Quit
End If

' ==========================================
' 5A. GIT USERNAME INPUT
' ==========================================

gitName = InputBox( _
    "Enter Git username:", _
    "Git Username", _
    gitName)

gitName = Trim(gitName)

If gitName = "" Then WScript.Quit

If InStr(gitName, """") > 0 Then
    MsgBox "Double quotes are not allowed in Git username.", vbCritical
    WScript.Quit
End If

' ==========================================
' 5B. GIT EMAIL INPUT
' ==========================================

gitEmail = InputBox( _
    "Enter Git email:", _
    "Git Email", _
    gitEmail)

gitEmail = Trim(gitEmail)

If gitEmail = "" Then WScript.Quit

If InStr(gitEmail, """") > 0 _
Or InStr(gitEmail, " ") > 0 _
Or InStr(gitEmail, "@") = 0 Then

    MsgBox "Invalid Git email!", vbCritical
    WScript.Quit

End If

' ==========================================
' 6. CONFIRMATION
' ==========================================

result = MsgBox( _
    "PLEASE CONFIRM YOUR GITHUB DETAILS" & vbCrLf & vbCrLf & _
    "Project Folder:" & vbCrLf & projectPath & vbCrLf & vbCrLf & _
    "Repository:" & vbCrLf & repoURL & vbCrLf & vbCrLf & _
    "Branch: " & branchName & vbCrLf & _
    "Commit: " & commitMessage & vbCrLf & vbCrLf & _
    "Git Username: " & gitName & vbCrLf & _
    "Git Email: " & gitEmail & vbCrLf & vbCrLf & _
    "Proceed with GitHub push?", _
    vbYesNo + vbQuestion, "Confirm GitHub Push")

If result <> vbYes Then WScript.Quit

' ==========================================
' 7. INITIALIZE GIT REPOSITORY
' ==========================================

If Not RunGit("init") Then StopScript

' ==========================================
' 8. CONFIGURE GIT USER
' ==========================================

If Not RunGit("config user.name """ & gitName & """") Then StopScript
If Not RunGit("config user.email """ & gitEmail & """") Then StopScript

' ==========================================
' 9. ADD ALL PROJECT FILES
' ==========================================

If Not RunGit("add .") Then StopScript

' ==========================================
' 10. CHECK FOR CHANGES / COMMITS
' ==========================================

headExists = (RunGitQuiet("rev-parse --verify HEAD") = 0)
diffCode = RunGitQuiet("diff --cached --quiet")

If diffCode = 1 Then

    tempFile = fso.BuildPath(fso.GetSpecialFolder(2).Path, fso.GetTempName())

    Set msgFile = fso.CreateTextFile(tempFile, True)
    msgFile.WriteLine commitMessage
    msgFile.Close

    If Not RunGit("commit -F """ & tempFile & """") Then
        fso.DeleteFile tempFile, True
        StopScript
    End If

    fso.DeleteFile tempFile, True

ElseIf diffCode = 0 Then

    If Not headExists Then
        MsgBox "No files are staged and the repository has no commits." & vbCrLf & _
               "Add at least one file to the project folder, then run again.", _
               vbCritical, "GitHub Auto Push"
        WScript.Quit
    End If

    MsgBox "No new changes detected." & vbCrLf & _
           "Continuing with existing commits.", _
           vbInformation, "GitHub Auto Push"

Else

    MsgBox "Unable to check staged changes.", vbCritical
    WScript.Quit

End If

' ==========================================
' 11. CONFIGURE GITHUB REMOTE
' ==========================================

remoteExists = (RunGitQuiet("remote get-url origin") = 0)

If remoteExists Then
    If Not RunGit("remote set-url origin """ & repoURL & """") Then StopScript
Else
    If Not RunGit("remote add origin """ & repoURL & """") Then StopScript
End If

' ==========================================
' 12. SET BRANCH NAME (SAFE)
' ==========================================

' If the branch exists, rename it. Otherwise, create/switch to it.
If RunGitQuiet("show-ref --verify --quiet refs/heads/" & branchName) <> 0 Then
    If Not RunGit("checkout -B """ & branchName & """") Then StopScript
Else
    If Not RunGit("branch -M """ & branchName & """") Then StopScript
End If

' ==========================================
' 13. PUSH TO GITHUB
' ==========================================

MsgBox "Uploading project to GitHub..." & vbCrLf & _
       "Please wait until the push completes.", _
       vbInformation, "GitHub Upload"

If Not RunGit("push -u origin """ & branchName & """") Then

    MsgBox "GITHUB PUSH FAILED!" & vbCrLf & vbCrLf & _
           "Possible reasons:" & vbCrLf & _
           "1. Authentication failure." & vbCrLf & _
           "2. Repository URL incorrect." & vbCrLf & _
           "3. Remote branch has unrelated commits." & vbCrLf & _
           "4. Internet connection issue." & vbCrLf & _
           "5. Insufficient repository permissions.", _
           vbCritical, "GitHub Push Failed"

    WScript.Quit

End If

' ==========================================
' 14. SUCCESS MESSAGE
' ==========================================

MsgBox "PROJECT SUCCESSFULLY PUSHED TO GITHUB!" & vbCrLf & vbCrLf & _
       "Repository: " & repoURL & vbCrLf & _
       "Branch: " & branchName & vbCrLf & _
       "Git User: " & gitName & vbCrLf & _
       "Git Email: " & gitEmail & vbCrLf & vbCrLf & _
       "Your project is now updated on GitHub.", _
       vbInformation, "GitHub Auto Push - Success"

WScript.Quit

' ==========================================
' GIT COMMAND EXECUTION FUNCTION
' ==========================================

Function RunGit(arguments)
    Dim exitCode

    On Error Resume Next
    exitCode = shell.Run("git " & arguments, 0, True)

    If Err.Number <> 0 Then
        MsgBox "Git command could not start:" & vbCrLf & vbCrLf & _
               "git " & arguments, _
               vbCritical, "Git Error"
        Err.Clear
        RunGit = False
        Exit Function
    End If

    If exitCode = 0 Then
        RunGit = True
    ElseIf exitCode = -1073741510 Then
        MsgBox "Git command was interrupted (window closed or Ctrl+C)." & vbCrLf & vbCrLf & _
               "git " & arguments & vbCrLf & vbCrLf & _
               "Please do not close the terminal window while the push is running.", _
               vbCritical, "Git Interrupted"
        RunGit = False
    Else
        MsgBox "Git command failed:" & vbCrLf & vbCrLf & _
               "git " & arguments & vbCrLf & vbCrLf & _
               "Exit Code: " & exitCode, _
               vbCritical, "Git Error"
        RunGit = False
    End If
End Function

Function RunGitQuiet(arguments)
    Dim exitCode

    On Error Resume Next
    exitCode = shell.Run("git " & arguments, 0, True)

    If Err.Number <> 0 Then
        RunGitQuiet = -1
        Err.Clear
    Else
        RunGitQuiet = exitCode
    End If
End Function

Sub StopScript()
    WScript.Quit
End Sub