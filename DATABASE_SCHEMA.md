# LearnPath Database Schema Documentation

**Database**: Convex  
**Status**: Ready to Deploy  
**Total Tables**: 6  
**Indices**: 14  

---

## 📊 Table Definitions

### 1. `users` Table
Stores user profile and track progress information.

| Field | Type | Description | Indexed |
|-------|------|-------------|---------|
| `_id` | Id | Unique document ID | ✅ Primary |
| `clerkId` | String | Unique Clerk user ID | ✅ Yes |
| `username` | String | User's username | No |
| `displayName` | String | Full display name | No |
| `email` | String | User email address | No |
| `avatar` | String | Avatar URL | No |
| `role` | "student" \| "teacher" | User role | No |
| `englishTrackProgress` | Object | English track data | No |
| `englishTrackProgress.currentLevel` | Int | Current level (1-8) | No |
| `englishTrackProgress.totalXP` | Int | Total XP earned | No |
| `englishTrackProgress.currentStreak` | Int | Day streak | No |
| `englishTrackProgress.lastActivityDate` | String | Last lesson date | No |
| `csTrackProgress` | Object | Computer Science track data | No |
| `csTrackProgress.currentLevel` | Int | Current level (1-8) | No |
| `csTrackProgress.totalXP` | Int | Total XP earned | No |
| `csTrackProgress.currentStreak` | Int | Day streak | No |
| `csTrackProgress.lastActivityDate` | String | Last lesson date | No |
| `achievements` | Array | Array of achievement IDs | No |
| `dojoClasses` | Array | Array of class IDs user is in | No |
| `createdAt` | String | Account creation timestamp | No |
| `updatedAt` | String | Last profile update | No |

**Query Examples:**
```ts
// Find user by Clerk ID
q.users.filter(u => u.clerkId === "user_123").first()

// Get user and their track progress
q.users.filter(u => u.clerkId === clerkId).first()
// Returns: { englishTrackProgress: {...}, csTrackProgress: {...} }
```

---

### 2. `dojoClasses` Table
Stores teacher-created classroom information.

| Field | Type | Description | Indexed |
|-------|------|-------------|---------|
| `_id` | Id | Unique document ID | ✅ Primary |
| `name` | String | Class name (e.g., "Mr. Smith's Class") | No |
| `code` | String | 6-character unique code (e.g., "ABC123") | ✅ Yes |
| `teacherId` | Id | Reference to teacher user document | ✅ Yes |
| `track` | "english" \| "cs" | Associated learning track | No |
| `students` | Array<Id> | Array of enrolled student user IDs | No |
| `studentCount` | Int | Number of enrolled students | No |
| `maxStudents` | Int | Maximum allowed students (default: 50) | No |
| `color` | String | UI color code (blue, purple, green, etc.) | No |
| `description` | String | Class description | No |
| `createdAt` | String | Class creation timestamp | No |
| `updatedAt` | String | Last class update | No |

**Query Examples:**
```ts
// Find class by code
q.dojoClasses.filter(c => c.code === "SMITH1").first()

// Get all classes taught by teacher
q.dojoClasses.filter(c => c.teacherId === teacherId).collect()

// Get class with student count
q.dojoClasses.filter(c => c._id === classId).first()
// Returns: { name: "...", students: [...], studentCount: 24 }
```

---

### 3. `classPoints` Table
Tracks teacher-awarded bonus points for students in classes.

| Field | Type | Description | Indexed |
|-------|------|-------------|---------|
| `_id` | Id | Unique document ID | ✅ Primary |
| `classId` | Id | Reference to dojo class | ✅ Yes |
| `studentId` | Id | Reference to student user | ✅ Yes |
| `points` | Int | Total points awarded in this class | No |
| `awardHistory` | Array | History of point awards | No |
| `awardHistory[].points` | Int | Points awarded in this instance | No |
| `awardHistory[].reason` | String | Why points were awarded | No |
| `awardHistory[].awardedAt` | String | Timestamp of award | No |
| `awardHistory[].awardedBy` | Id | Teacher who awarded points | No |
| `createdAt` | String | Record creation timestamp | No |
| `updatedAt` | String | Last update timestamp | No |

**Query Examples:**
```ts
// Get student's points in a class
q.classPoints
  .filter(cp => cp.classId === classId && cp.studentId === studentId)
  .first()
// Returns: { points: 2850, awardHistory: [...] }

// Get all students' points in a class
q.classPoints.filter(cp => cp.classId === classId).collect()
// Returns: [{ studentId, points }, ...]
```

---

### 4. `lessonProgress` Table
Tracks individual student progress through lessons in each track.

| Field | Type | Description | Indexed |
|-------|------|-------------|---------|
| `_id` | Id | Unique document ID | ✅ Primary |
| `userId` | Id | Reference to student user | ✅ Yes |
| `lessonId` | String | Lesson identifier | ✅ Yes |
| `track` | "english" \| "cs" | Learning track | ✅ Yes (composite) |
| `level` | Int | Level of the lesson (1-8) | No |
| `isCompleted` | Boolean | Whether lesson is completed | No |
| `score` | Int | Lesson score (0-100) | No |
| `xpEarned` | Int | XP points earned from lesson | No |
| `exercisesCompleted` | Int | Number of exercises finished | No |
| `totalExercises` | Int | Total exercises in lesson | No |
| `timeSpent` | Int | Time spent in seconds | No |
| `attempts` | Int | Number of lesson attempts | No |
| `startedAt` | String | First attempt timestamp | No |
| `completedAt` | String | Completion timestamp (or null) | No |
| `lastAccessedAt` | String | Last access timestamp | No |

**Query Examples:**
```ts
// Get student's progress on English track
q.lessonProgress
  .filter(lp => lp.userId === userId && lp.track === "english")
  .collect()
// Returns: [{ lessonId, level, isCompleted, score, xpEarned }, ...]

// Get specific lesson progress
q.lessonProgress
  .filter(lp => lp.userId === userId && lp.lessonId === "lesson_1")
  .first()
// Returns: { score: 85, xpEarned: 150, isCompleted: true }
```

---

### 5. `exercises` Table
Stores exercise definitions used in lessons.

| Field | Type | Description | Indexed |
|-------|------|-------------|---------|
| `_id` | Id | Unique document ID | ✅ Primary |
| `lessonId` | String | Parent lesson ID | ✅ Yes |
| `title` | String | Exercise title | No |
| `type` | ExerciseType | Type (multiple-choice, fill-blank, etc.) | No |
| `difficulty` | DifficultyLevel | Difficulty (easy, medium, hard) | No |
| `track` | "english" \| "cs" | Associated track | No |
| `content` | String | Exercise prompt/question | No |
| `options` | Array | Multiple choice options (if applicable) | No |
| `options[].text` | String | Option text | No |
| `options[].isCorrect` | Boolean | Whether this is correct | No |
| `correctAnswer` | String | Expected answer | No |
| `hints` | Array<String> | Helpful hints for students | No |
| `explanation` | String | Explanation after answer | No |
| `generatedByAI` | Boolean | Whether AI-generated | No |
| `xpReward` | Int | XP for correct answer | No |
| `timeLimit` | Int | Time limit in seconds (0 = no limit) | No |
| `createdAt` | String | Creation timestamp | No |

**Query Examples:**
```ts
// Get exercises for a lesson
q.exercises.filter(ex => ex.lessonId === "lesson_1").collect()
// Returns: [{ title, type, difficulty, content }, ...]

// Get hard exercises
q.exercises
  .filter(ex => ex.lessonId === lessonId && ex.difficulty === "hard")
  .collect()
```

---

### 6. `exerciseResults` Table
Records student attempts and results on exercises.

| Field | Type | Description | Indexed |
|-------|------|-------------|---------|
| `_id` | Id | Unique document ID | ✅ Primary |
| `userId` | Id | Student who answered | ✅ Yes |
| `exerciseId` | Id | Exercise attempted | ✅ Yes |
| `lessonId` | String | Parent lesson ID | No |
| `isCorrect` | Boolean | Whether answer was correct | No |
| `studentAnswer` | String | Student's provided answer | No |
| `correctAnswer` | String | Expected correct answer | No |
| `timeSpent` | Int | Time taken in seconds | No |
| `xpEarned` | Int | XP points awarded | No |
| `attempt` | Int | Attempt number (1st, 2nd, etc.) | No |
| `feedback` | String | Feedback/explanation shown | No |
| `submittedat` | String | Submission timestamp | No |

**Query Examples:**
```ts
// Get student's results on an exercise
q.exerciseResults
  .filter(er => er.userId === userId && er.exerciseId === exerciseId)
  .collect()
// Returns: [{ isCorrect, timeSpent, xpEarned, attempt }, ...]

// Get recent exercise submissions
q.exerciseResults
  .filter(er => er.userId === userId)
  .order("submittedat", "desc")
  .take(10)
```

---

## 🔍 Index Information

**Indices created for optimization:**

| Index Name | Table | Fields | Purpose |
|------------|-------|--------|---------|
| `by_clerkId` | users | clerkId | Quick user lookup from Clerk auth |
| `by_classCode` | dojoClasses | code | Find class by student-entered code |
| `by_teacherId` | dojoClasses | teacherId | Get all classes for a teacher |
| `by_classAndStudent` | classPoints | classId, studentId | Get student points in class |
| `by_userId` | lessonProgress | userId | Get all lessons for student |
| `by_userAndTrack` | lessonProgress | userId, track | Get track-specific progress |
| `by_lessonId` | lessonProgress | lessonId | Get student list for lesson |
| `by_userLesson` | lessonProgress | userId, lessonId | Get specific lesson progress |
| `by_lessonId_ex` | exercises | lessonId | Get exercises for lesson |
| `by_userId_ex` | exerciseResults | userId | Get student's exercise results |
| `by_exerciseId_ex` | exerciseResults | exerciseId | See all attempts on exercise |
| `by_userExercise` | exerciseResults | userId, exerciseId | Get student's attempts on specific exercise |

---

## 🔗 Relationships

```
User
  ├── englishTrackProgress (embedded object)
  ├── csTrackProgress (embedded object)
  ├── dojoClasses (array of class IDs)
  └── achievements (array of achievement IDs)

DojoClass
  ├── teacherId → User (reference)
  └── students (array of student IDs → User references)

ClassPoints
  ├── classId → DojoClass (reference)
  ├── studentId → User (reference)
  └── awardHistory[].awardedBy → User (reference)

LessonProgress
  ├── userId → User (reference)
  └── lessonId → Lesson (string reference)

Exercise
  └── lessonId → Lesson (string reference)

ExerciseResult
  ├── userId → User (reference)
  ├── exerciseId → Exercise (reference)
  └── lessonId → Lesson (string reference)
```

---

## 📈 Expected Data Growth

**Estimated yearly data volume (1000 active users):**

| Table | Est. Documents | Size |
|-------|-----------------|------|
| users | 1,000 | ~500 KB |
| dojoClasses | 50 | ~10 KB |
| classPoints | 5,000 | ~500 KB |
| lessonProgress | 50,000 | ~5 MB |
| exercises | 500 | ~1 MB |
| exerciseResults | 500,000 | ~25 MB |
| **TOTAL** | **556,550** | **~32 MB** |

Convex free tier supports 5GB of storage, easily accommodating this scale.

---

## 🚀 Deployment

### Before Deploying:
1. Review all field types and constraints
2. Ensure indices are appropriate for expected queries
3. Test data insertion and retrieval
4. Validate Clerk webhook integration

### Deployment Command:
```bash
npx convex deploy
```

### Post-Deployment:
1. Verify schema in Convex dashboard
2. Check indices are active
3. Create test webhook call from Clerk
4. Monitor logs in dashboard

---

## 📝 Modification Guide

To add new fields to tables:

1. **Update `convex/schema.ts`:**
```ts
export const users = defineTable({
  clerkId: v.string(),
  // ... existing fields
  newField: v.string(), // Add new field
})
```

2. **Run migration:**
```bash
npx convex deploy
```

3. **Update TypeScript types in `src/types/index.ts`**

4. **Update Convex functions** if needed

---

**Last Updated**: December 12, 2025  
**Schema Version**: 1.0  
**Ready for**: Production Deployment
