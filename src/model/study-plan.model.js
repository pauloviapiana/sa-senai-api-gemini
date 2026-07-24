import sequelize from "../database/connection.js"
import { DataTypes } from "sequelize"
import { User } from "./user.model.js"

export const StudyPlan = sequelize.define("study_plans", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: "id"
        }
    },
    theme: {
        type: DataTypes.STRING,
        allowNull: false
    },
    note: {
        type: DataTypes.STRING,
        allowNull: true
    },
    difficulty: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    targetSubject: {
        type: DataTypes.STRING,
        allowNull: false
    },
    planDetails: {
        type: DataTypes.JSONB,
        allowNull: false
    }
})