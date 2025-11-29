import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    attendance_app_menu: {
                        table: 'sys_app_application'
                        id: 'ce0637ae0c4d4a4aa563cb596d8d9364'
                    }
                    attendance_category: {
                        table: 'sys_app_category'
                        id: '1eea380bec6c47078b2e0e320f804032'
                    }
                    attendance_create_acl: {
                        table: 'sys_security_acl'
                        id: 'c095011b303a4f9eb243380d2d06394a'
                    }
                    attendance_delete_acl: {
                        table: 'sys_security_acl'
                        id: 'c5408a6cf2c0473c9d0770207afa123c'
                    }
                    attendance_manager_module: {
                        table: 'sys_app_module'
                        id: 'e1a4a940687943c3a6a2f8deacb07557'
                    }
                    attendance_read_student_acl: {
                        table: 'sys_security_acl'
                        id: '13156eb4f8e344b69560a1312dc0e0f2'
                    }
                    attendance_read_teacher_acl: {
                        table: 'sys_security_acl'
                        id: '2838821c2ede486a884595c51f3cd762'
                    }
                    attendance_records_module: {
                        table: 'sys_app_module'
                        id: 'c5003ed9f94c4383923b41dfe32749b6'
                    }
                    attendance_update_acl: {
                        table: 'sys_security_acl'
                        id: '901c82ca09784b94ad753bda50a0aa2d'
                    }
                    'attendance-manager-page': {
                        table: 'sys_ui_page'
                        id: '163b317560034ab18d372d8818a2ac4c'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '8dab38ef0db74965b290bad5378bba5c'
                    }
                    'components/AttendanceEntry.css': {
                        table: 'sys_ux_theme_asset'
                        id: '8540b0ee6e6b4ee4843e34a1ba99f25b'
                    }
                    'components/AttendanceReports.css': {
                        table: 'sys_ux_theme_asset'
                        id: 'ddbfbf45c6fd4a288090e65e710635af'
                    }
                    daily_attendance_module: {
                        table: 'sys_app_module'
                        id: '1152b94e14c1431ea02a2c9681c044e9'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'cdf3847c92754769a8b88d9b5396053e'
                    }
                    reports_separator: {
                        table: 'sys_app_module'
                        id: '03204d751c83438fa6c6839f847c3f4e'
                    }
                    weekly_attendance_module: {
                        table: 'sys_app_module'
                        id: '312c79d2edd344d480cda11b7c88ccd5'
                    }
                    'x_1603224_class_at/main': {
                        table: 'sys_ux_lib_asset'
                        id: '2807ff99f3714598be3c1b14150f0693'
                    }
                    'x_1603224_class_at/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: 'a060f814f7d043c5a9097d3f579822e0'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice'
                        id: '008467d9ab944fa6bf8a5fd502e83919'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'chemistry'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '096569f5a6b444b9a5935bad796b0ce9'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_status'
                            value: 'present'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0c215d531e2f4f2d96c6cb2eeb59395d'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'history'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0d7bfd6c86534df39698acce7b0c74f1'
                        key: {
                            sys_security_acl: 'c5408a6cf2c0473c9d0770207afa123c'
                            sys_user_role: {
                                id: 'cb254f4796714998bcfa8ec69e2c359e'
                                key: {
                                    name: 'x_1603224_class_at.teacher'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0edb267487bf427e9d6d7a858c63ac10'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_marked_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0f7e9fb6ab6e4cc7b46ba3f076c35a52'
                        key: {
                            sys_security_acl: '901c82ca09784b94ad753bda50a0aa2d'
                            sys_user_role: {
                                id: 'cb254f4796714998bcfa8ec69e2c359e'
                                key: {
                                    name: 'x_1603224_class_at.teacher'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '167857fc0b1c42baa982bbed22e87dc6'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_8a'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '1fc233e8df87476fab1998dc4cb29c06'
                        key: {
                            name: 'x_1603224_class_at.student'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '31ab42a62d5c436d8a0076ad3ead077f'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'physics'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '330ba1d678e149268e1791dbd92db895'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '34391fdc475048779de01cf714900aff'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'geography'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '34e721c3e09248c9bc606f3256cf6005'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '35a44a9bb0314f738aa0946dbafca4af'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'physical_education'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '54db794dc68c4a7c8e3166fafc67ded8'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'computer_science'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '58963736c8de474f82871b9b9c609396'
                        key: {
                            sys_security_acl: '2838821c2ede486a884595c51f3cd762'
                            sys_user_role: {
                                id: 'cb254f4796714998bcfa8ec69e2c359e'
                                key: {
                                    name: 'x_1603224_class_at.teacher'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '597f2b9624354a359438183a30d154b8'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_6b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5a50464c50fd417cac3ded1b285c87c1'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5cb22fa89b0143c591660cc298319bd5'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'english'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '602d247d3bac419aadec8f010e693661'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_status'
                            value: 'late'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '637ca99141124d8ebd14b20f10dc5595'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '766f37eb30814a72ad7d0ad4d0f1b455'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_7a'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '78a5095e46de4cfdae3b2670c432e747'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_student'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7af38adc8b9b4afcba8de790fee28af6'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_9a'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7bea0f2a0cea49af846101d91188927d'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7d09e360d9ba48d9afc7798517743a1f'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'mathematics'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '833075200b564c4fa470a4e0051ea2a4'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_10a'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8807829481bb4af09fa64fd311031287'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'biology'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8a756915910e4ef2ae8c772807811978'
                        key: {
                            sys_security_acl: '13156eb4f8e344b69560a1312dc0e0f2'
                            sys_user_role: {
                                id: '1fc233e8df87476fab1998dc4cb29c06'
                                key: {
                                    name: 'x_1603224_class_at.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '90febb28dcdc44649b59778affe688de'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '914457402fc143e48133fa1245ba46d9'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '944dc88413004bfdb0c1fd279cb2bb19'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9497730bd22948b48d87513a0c940b23'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_status'
                            value: 'absent'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c927b97fde54c1788868baa2ba2af5b'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9e51c779b9004123abd6b226194a8b3d'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_6a'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac7e4f2863b8466a9228185cf5c33f02'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_student'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'adaf4ea8acba4587ab4739efc71e020b'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_8b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b2c50865047b47ee9e9115d85515d113'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_10b'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'cb254f4796714998bcfa8ec69e2c359e'
                        key: {
                            name: 'x_1603224_class_at.teacher'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cb817beafbc947f6a63072cdb1ac9824'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                            value: 'science'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd0b09b36838e417ba8464bf531b9b88a'
                        key: {
                            sys_security_acl: 'c095011b303a4f9eb243380d2d06394a'
                            sys_user_role: {
                                id: 'cb254f4796714998bcfa8ec69e2c359e'
                                key: {
                                    name: 'x_1603224_class_at.teacher'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_view'
                        id: 'Default view'
                        key: {
                            name: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e1e94a992ca44e938c7c7de364c8ed01'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ebce03f970704181b8038d7154622f96'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ecc33fd3d7884549ada73e055b35d9cc'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_marked_by'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'eeb1967bb3f84a88876fb014c39070e5'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_9b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f047c0584a4d424ebf07dcd4e9b66105'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_subject'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'feac4f6c358e4bc094b4d1abf7531134'
                        key: {
                            name: 'x_1603224_class_at_u_class_attendance'
                            element: 'u_class'
                            value: 'class_7b'
                        }
                    },
                ]
            }
        }
    }
}
