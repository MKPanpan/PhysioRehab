// data.js - Mis à jour le 11/12/2026

const ANATOMICAL_REGIONS = [
    {
        "id": "cou",
        "label": "Cervicales"
    },
    {
        "id": "dos",
        "label": "Dos / Thorax"
    },
    {
        "id": "lombaire",
        "label": "Lombaires"
    },
    {
        "id": "epaule",
        "label": "Épaules"
    },
    {
        "id": "bras",
        "label": "Bras / Avant-bras"
    },
    {
        "id": "hanche",
        "label": "Bassin / Hanches"
    },
    {
        "id": "jambe",
        "label": "Cuisse / Jambes"
    },
    {
        "id": "general",
        "label": "Général / Proprioception"
    }
];

const DEFAULT_EXERCISES = [
    {
        "id": "ex_1111",
        "title": "\"Oui\" de la tête",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_mob_flex_ext_assis.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1112",
        "title": "Double menton",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_mob_ext_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1121",
        "title": "Inclinaison de la tête",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_mob_incl_assis.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1131",
        "title": "\"Non\" de la tête",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_mob_rot_assis.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1191",
        "title": "Nerf médian",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_mob_neuro_assis_median.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1192",
        "title": "Nerf radial",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_mob_neuro_assis_radial.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1193",
        "title": "Nerf ulnaire",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_mob_neuro_assis_ulnaire.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1211",
        "title": "Étirement des extenseurs du cou",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_stretch_flex_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1212",
        "title": "Étirement des fléchisseurs du cou",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_stretch_ext_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1221",
        "title": "Cercles de la tête",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_stretch_circle_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1231",
        "title": "Étirement du trapèze supérieur",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_stretch_trapeze_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1241",
        "title": "Étirement des scalènes",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_stretch_scalene_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1251",
        "title": "Étirement du SCOM",
        "region": "cou",
        "category": "mobilisation_etirement",
        "media": "images/cou_stretch_scom_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1311",
        "title": "Renforcement des extenseurs du cou",
        "region": "cou",
        "category": "renforcement",
        "media": "images/cou_renfo_ext_debout_iso.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1321",
        "title": "Shrug avec élastique",
        "region": "cou",
        "category": "renforcement",
        "media": "images/cou_renfo_trapeze_debout_elastique_shrug.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_1322",
        "title": "Shrug avec haltères",
        "region": "cou",
        "category": "renforcement",
        "media": "images/cou_renfo_trapeze_debout_dumbbell_shrug.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2111",
        "title": "Dos du chat",
        "region": "dos",
        "category": "mobilisation_etirement",
        "media": "images/dos_mob_flex_quadru_chat.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2121",
        "title": "Extension du dos",
        "region": "dos",
        "category": "mobilisation_etirement",
        "media": "images/dos_mob_ext_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2122",
        "title": "Extension du dos avec bâton",
        "region": "dos",
        "category": "mobilisation_etirement",
        "media": "images/dos_mob_ext_assis_baton.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2131",
        "title": "Inclinaison du dos",
        "region": "dos",
        "category": "mobilisation_etirement",
        "media": "images/dos_mob_incl_debout.gif",
        "instructions": "- Gardez les pieds écartés\n- Étirez le bras vers le haut et le côté\n- Alternez de chaque côté\n- Vous devez sentir l'étirement au niveau des flancs"
    },
    {
        "id": "ex_2141",
        "title": "Rotation du tronc",
        "region": "dos",
        "category": "mobilisation_etirement",
        "media": "images/dos_mob_rot_debout.gif",
        "instructions": "- Gardez les pieds écartés\n- Tournez le tronc sans tourner le bassin\n- Alternez de chaque côté\n- Vous devez sentir l'étirement au milieu du dos"
    },
    {
        "id": "ex_2142",
        "title": "Rotation du dos à 4 pattes",
        "region": "dos",
        "category": "mobilisation_etirement",
        "media": "images/dos_mob_rot_quadru.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2211",
        "title": "Étirement des extenseurs du dos",
        "region": "dos",
        "category": "mobilisation_etirement",
        "media": "images/dos_stretch_ext_assis.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2212",
        "title": "Sphinx",
        "region": "dos",
        "category": "mobilisation_etirement",
        "media": "images/dos_stretch_ext_ventral_sphinx.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2311",
        "title": "Renforcement des abaisseurs bilatéraux sur poulie haute",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_flex_debout_cable.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2321",
        "title": "Superman W",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_long_ventral_superman_w.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2322",
        "title": "Superman Y",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_long_ventral_superman_y.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2331",
        "title": "Oiseau avec élastique",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_rhombo_debout_elastique_oiseau.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2332",
        "title": "Rowing avec une haltère",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_rhombo_quadru_dumbbell_rowing.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2333",
        "title": "Rowing sur poulie haute",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_rhombo_debout_cable_rowing.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2334",
        "title": "Oiseau sur poulie haute",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_rhombo_debout_cable_oiseau.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2341",
        "title": "Rowing avec élastique 1",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_trapeze_debout_elastique_rowing_1.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2342",
        "title": "Rowing avec élastique 2",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_trapeze_debout_elastique_rowing_2.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2343",
        "title": "Rowing assis sur poulie basse",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_trapeze_assis_cable_rowing.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2344",
        "title": "Rowing avec deux haltères",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_trapeze_ventral_dumbbell_rowing.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2345",
        "title": "Rowing avec barre",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_trapeze_debout_barre_rowing.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2351",
        "title": "Tirage vertical assis sur poulie haute",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_dorsal_assis_cable_tirage.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2352",
        "title": "Tirage vertical sur poulie haute",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_dorsal_debout_cable_tirage.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2353",
        "title": "Rowing inversé",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_dorsal_dorsal_barre_rowing_inverse.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2354",
        "title": "Tractions",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_dorsal_debout_traction.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2361",
        "title": "Renforcement des pectoraux avec élastique",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_pec_assis_elastique.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2362",
        "title": "Renforcement des abaisseurs sur poulie haute",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_pec_debout_cable.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2363",
        "title": "Pompes contre un mur",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_pec_debout_mur_pompe.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2364",
        "title": "Pompes",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_pec_ventral_pompe.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2365",
        "title": "Développé couché avec haltères",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_pec_dorsal_dumbbell_developpe.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_2366",
        "title": "Développé couché avec barre",
        "region": "dos",
        "category": "renforcement",
        "media": "images/dos_renfo_pec_dorsal_barre_developpe.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3111",
        "title": "Flexion et extension lombaire assis",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_mob_flex_ext_assis.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3112",
        "title": "Flexion lombaire assis",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_mob_flex_assis.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3113",
        "title": "Good Morning avec bâton",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_mob_flex_debout_baton_good_morning.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3121",
        "title": "Extension lombaire assis",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_mob_ext_assis.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3131",
        "title": "Rotation lombaire allongé",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_mob_rot_dorsal.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3132",
        "title": "Rotation du tronc assis",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_mob_rot_assis.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3191",
        "title": "Nerf sciatique",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_mob_neuro_assis_sciatique.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3211",
        "title": "Posture de l'enfant",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_stretch_flex_quadru_enfant.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3212",
        "title": "Doigts-sol",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_stretch_flex_debout_doigt_sol.gif",
        "instructions": "- Gardez les jambes tendues\n- Descendez doucement le plus bas possible sans douleur\n- Remontez et étirez les bras et le dos vers le haut\n- Vous devez sentir l'étirement dans le dos et derrière les cuisses"
    },
    {
        "id": "ex_3221",
        "title": "Cobra",
        "region": "lombaire",
        "category": "mobilisation_etirement",
        "media": "images/lombaire_stretch_ext_ventral_cobra.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3311",
        "title": "Dead bug",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_abdo_dorsal_dead_bug.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3312",
        "title": "Touche cheville",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_abdo_dorsal_incl.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3313",
        "title": "Crunch vélo",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_abdo_dorsal_velo.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3314",
        "title": "Crunch genoux",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_abdo_dorsal_main_genou.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3315",
        "title": "Crunch croisé",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_abdo_dorsal_crunch_croise.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3316",
        "title": "Crunch",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_abdo_dorsal_crunch.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3317",
        "title": "Planche sur les genoux",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_abdo_ventral_planche_genou.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3318",
        "title": "Planche",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_abdo_ventral_planche.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3321",
        "title": "Rotation du tronc avec élastique",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_lat_debout_elastique_rot.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3322",
        "title": "Russian twist avec poids",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_lat_dorsal_dumbbell_russian_twist.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3323",
        "title": "Crunch latéral",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_lat_lateral_crunch.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3324",
        "title": "Planche latérale",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_lat_lateral_planche.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3331",
        "title": "Bird Dog",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_ext_quadru_bird_dog.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_3341",
        "title": "Marche du fermier",
        "region": "lombaire",
        "category": "renforcement",
        "media": "images/lombaire_renfo_core_debout_dumbbell_farmers_walk.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4111",
        "title": "Pendule",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_mob_pendule_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4112",
        "title": "Cercles des épaules",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_mob_circle_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4121",
        "title": "Flexion des épaules allongé avec bâton",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_mob_flex_dorsal_baton.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4122",
        "title": "Flexion des épaules debout avec bâton",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_mob_flex_debout_baton.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4131",
        "title": "Extension des épaules",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_mob_ext_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4141",
        "title": "Rotation externe des épaules avec bâton",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_mob_rot_debout_baton_ext_1.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4142",
        "title": "Rotation externe R3 des épaules avec bâton",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_mob_rot_debout_baton_ext_2.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4143",
        "title": "Rotation interne des épaules avec bâton",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_mob_rot_debout_baton_int.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4211",
        "title": "Étirement du deltoïde et du grand dorsal",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_stretch_delt_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4221",
        "title": "Étirement du pectoral",
        "region": "epaule",
        "category": "mobilisation_etirement",
        "media": "images/epaule_stretch_pec_debout_mur.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4311",
        "title": "Renforcement des deltoïdes avec élastique",
        "region": "epaule",
        "category": "renforcement",
        "media": "images/epaule_renfo_delt_debout_elastique.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4312",
        "title": "Renforcement du deltoïde avec haltère",
        "region": "epaule",
        "category": "renforcement",
        "media": "images/epaule_renfo_delt_debout_dumbbell.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4313",
        "title": "Renforcement du deltoïde antérieur avec haltère",
        "region": "epaule",
        "category": "renforcement",
        "media": "images/epaule_renfo_delt_debout_dumbbell_ant.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4314",
        "title": "Développé militaire avec barre",
        "region": "epaule",
        "category": "renforcement",
        "media": "images/epaule_renfo_delt_debout_barre_militaire.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4321",
        "title": "Renforcement des rotateurs internes d'épaule contre le mur",
        "region": "epaule",
        "category": "renforcement",
        "media": "images/epaule_renfo_rot_debout_mur_int.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_4322",
        "title": "Renforcement des rotateurs externes d'épaule avec haltère",
        "region": "epaule",
        "category": "renforcement",
        "media": "images/epaule_renfo_rot_lateral_dumbbell_ext.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5221",
        "title": "Étirement du triceps",
        "region": "bras",
        "category": "mobilisation_etirement",
        "media": "images/bras_stretch_triceps_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5311",
        "title": "Biceps curl avec élastique",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_biceps_debout_elastique.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5312",
        "title": "Biceps curl avec haltère",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_biceps_debout_dumbbell.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5313",
        "title": "Biceps curl sur poulie basse",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_biceps_debout_cable.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5314",
        "title": "Biceps curl avec barre",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_biceps_debout_barre.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5315",
        "title": "Biceps curl concentré",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_biceps_assis_dumbbell_concentre.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5321",
        "title": "Renforcement des triceps avec élastique",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_triceps_debout_elastique.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5322",
        "title": "Triceps kickback avec haltère",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_triceps_debout_dumbbell_kickback.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5323",
        "title": "Renforcement du triceps avec haltère",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_triceps_debout_dumbbell_overhead.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5324",
        "title": "Renforcement des triceps sur poulie haute",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_triceps_debout_cable.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5325",
        "title": "Dips sur banc",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_triceps_assis_dips.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5331",
        "title": "Renforcement des épicondyliens médiaux avec élastique",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_epimed_assis_elastique.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5332",
        "title": "Renforcement des épicondyliens médiaux avec haltère",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_epimed_assis_dumbbell.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5341",
        "title": "Renforcement des épicondyliens latéraux avec élastique",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_epilat_assis_elastique.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5342",
        "title": "Renforcement des épicondyliens latéraux avec haltère",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_epilat_assis_dumbbell.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_5343",
        "title": "Renforcement des supinateurs avec haltère",
        "region": "bras",
        "category": "renforcement",
        "media": "images/bras_renfo_epilat_assis_dumbbell_supi.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6211",
        "title": "Étirement du psoas",
        "region": "hanche",
        "category": "mobilisation_etirement",
        "media": "images/hanche_stretch_psoas_debout.gif",
        "instructions": "- Gardez le dos bien droit\n- Avancez le bassin pour étirer la hanche vers l'arrière\n- Vous devez sentir l'étirement au niveau du pli de l'aine\n- Tenez la position le temps indiqué pour chaque côté"
    },
    {
        "id": "ex_6221",
        "title": "Étirement du grand fessier",
        "region": "hanche",
        "category": "mobilisation_etirement",
        "media": "images/hanche_stretch_glute_dorsal.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6231",
        "title": "Étirement du piriforme",
        "region": "hanche",
        "category": "mobilisation_etirement",
        "media": "images/hanche_stretch_piriforme_dorsal.gif",
        "instructions": "- Gardez les épaules au sol\n- Amenez le genou vers le côté opposé\n- Vous devez sentir l'étirement dans la fesse\n- Tenez la position le temps indiqué pour chaque côté"
    },
    {
        "id": "ex_6241",
        "title": "Étirement des adducteurs",
        "region": "hanche",
        "category": "mobilisation_etirement",
        "media": "images/hanche_stretch_add_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6311",
        "title": "Flexion de hanche",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_psoas_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6321",
        "title": "Extension de hanche",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_glute_debout_ext.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6322",
        "title": "Extension de hanche à 4 pattes",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_glute_quadru.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6323",
        "title": "Pont",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_glute_dorsal_pont.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6324",
        "title": "Pont unilatéral",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_glute_dorsal_pont_unilat.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6325",
        "title": "Pont avec barre",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_glute_dorsal_barre_pont.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6326",
        "title": "Deadlift avec élastique",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_glute_debout_elastique_deadlift.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6327",
        "title": "Deadlift avec barre",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_glute_debout_barre_deadlift.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6331",
        "title": "Abduction de hanche",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_glute_debout_lat.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_6332",
        "title": "Renforcement du moyen fessier",
        "region": "hanche",
        "category": "renforcement",
        "media": "images/hanche_renfo_glute_lateral.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7211",
        "title": "Étirement du quadriceps debout",
        "region": "jambe",
        "category": "mobilisation_etirement",
        "media": "images/jambe_stretch_quad_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7212",
        "title": "Étirement du quadriceps sur le ventre",
        "region": "jambe",
        "category": "mobilisation_etirement",
        "media": "images/jambe_stretch_quad_ventral.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7213",
        "title": "Étirement du quadriceps sur le côté",
        "region": "jambe",
        "category": "mobilisation_etirement",
        "media": "images/jambe_stretch_quad_lateral.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7221",
        "title": "Étirement des ischio-jambiers",
        "region": "jambe",
        "category": "mobilisation_etirement",
        "media": "images/jambe_stretch_ischio_dorsal.gif",
        "instructions": "- Tendez la jambe et amenez la pointe de pied vers vous\n- Vous pouvez vous aider d'une serviette placée sous la plante du pied\n- Vous devez sentir l'étirement derrière la cuisse\n- Tenez la position le temps indiqué pour chaque côté"
    },
    {
        "id": "ex_7231",
        "title": "Étirement du mollet",
        "region": "jambe",
        "category": "mobilisation_etirement",
        "media": "images/jambe_stretch_triceps_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7310",
        "title": "Chaise contre le mur",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_assis_mur_chaise.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7311",
        "title": "Extension du genou",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_assis.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7312",
        "title": "Renforcement du quadriceps avec élastique",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_assis_elastique.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7313",
        "title": "Renforcement du quadriceps sur poulie basse",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_assis_cable.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7314",
        "title": "Squat",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_debout_squat.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7315",
        "title": "Squat avec haltères",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_debout_dumbbell_squat.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7316",
        "title": "Squat avec élastique",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_debout_elastique_squat.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7317",
        "title": "Squat avec barre",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_debout_barre_squat.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7318",
        "title": "Fente",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_debout_fente.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7319",
        "title": "Fente avec haltères",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_quad_debout_dumbbell_fente.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7321",
        "title": "Flexion du genou",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_ischio_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7322",
        "title": "Renforcement des Ischio-jambiers avec élastique",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_ischio_debout_elastique.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7331",
        "title": "Pointes de pied",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_triceps_debout.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7332",
        "title": "Pointes de pied avec haltères",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_triceps_debout_dumbbell.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_7333",
        "title": "Pointes de pied sur escalier",
        "region": "jambe",
        "category": "renforcement",
        "media": "images/jambe_renfo_triceps_debout_escalier.gif",
        "instructions": "- instructions"
    },
    {
        "id": "ex_8211",
        "title": "World's greatest stretch",
        "region": "general",
        "category": "mobilisation_etirement",
        "media": "images/general_stretch_quadru_worlds_greatest.gif",
        "instructions": "- instructions"
    }
];

const DEFAULT_PROGRAMS = [
    {
        "id": "prog_0",
        "title": "Test",
        "region": "general",
        "description": "",
        "exercises": [
            {
                "exerciseId": "ex_1111",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796129083280",
        "title": "Dérouillage doux et décontraction cervicale",
        "region": "cou",
        "description": "Cervicalgie aigue non spécifique\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 60,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796129224892",
        "title": "Éveil isométrique antalgique des extenseurs cervicaux",
        "region": "cou",
        "description": "cervicalgie aigue, instabilité douloureuse post-traumatique légère\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1311",
                "type": "reps",
                "sets": 4,
                "reps": 6,
                "duration": 30,
                "rest": 20
            },
            {
                "exerciseId": "ex_1131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796129340458",
        "title": "Relâchement de l'axe cervico-scapulaire",
        "region": "cou",
        "description": "céphalées cervico-géniques, tension trapézo-cervicale aigue\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1231",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_1121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796129428816",
        "title": "Glissement neural doux du membre supérieur",
        "region": "cou",
        "description": "cervico-brachialgie modérée\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1191",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1193",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1193",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796129528593",
        "title": "Décompression posturale cervicale",
        "region": "cou",
        "description": "Cervicalgie posturale, fatigue musculaire cervicale\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1211",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_1212",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 20,
                "rest": 15
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796129639012",
        "title": "Mobilité globale et assouplissement des chaines latérales",
        "region": "cou",
        "description": "cervicalgie subaigue, raideur cervicale persistante\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_1221",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1241",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_1251",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 20,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796129741485",
        "title": "Contrôle isométrique et endurance des extenseurs cervicaux",
        "region": "cou",
        "description": "cervicalgie chronique stabilisée, déficit d'endurance cervicale\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1311",
                "type": "reps",
                "sets": 4,
                "reps": 8,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1231",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_1131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796129887949",
        "title": "Ouverture thoracique et décharge cervicale",
        "region": "cou",
        "description": "cervicalgie avec hypercyphose thoracique, syndrome du défilé thoracique léger\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 150,
                "rest": 0
            },
            {
                "exerciseId": "ex_2121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1241",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796129973316",
        "title": "Réharmonisation des haubans antérieurs et latéraux du cou",
        "region": "cou",
        "description": "torticolis récidivant, raideur cervicale unilatérale subaigue\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_1121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1251",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_1241",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_1131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796130065177",
        "title": "Neurodynamique et mobilité cervicale progressive",
        "region": "cou",
        "description": "cervico-brachialgie subaigue\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1191",
                "type": "reps",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1193",
                "type": "reps",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1192",
                "type": "reps",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796133059972",
        "title": "Stabilisation scapulo-cervicale à l'élastique",
        "region": "cou",
        "description": "cervicalgie associée à une dyskinésie scapulaire légère, fatigue trapézienne\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1321",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2341",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_1231",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796133167638",
        "title": "Réveil des rétracteurs scapulaires sans tension cervicale",
        "region": "cou",
        "description": "cervicalgie sur posture projetée vers l'avant\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2122",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_1212",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 20,
                "rest": 15
            },
            {
                "exerciseId": "ex_1131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796133273493",
        "title": "Coordination et mobilité complète du rachis cervical",
        "region": "cou",
        "description": "raideur cervicale post-immobilisation, séquelle d'entorse bénigne\nintermédiare\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_1221",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1311",
                "type": "reps",
                "sets": 3,
                "reps": 8,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796133400210",
        "title": "Renforcement scapulo-trapézien avec haltères et contrôle cervical",
        "region": "cou",
        "description": "cervicalgie chronique, instabilité fonctionnelle cervico-thoracique\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            },
            {
                "exerciseId": "ex_1322",
                "type": "reps",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2332",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_1311",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796133496189",
        "title": "Endurance et force de la ceinture scapulaire",
        "region": "cou",
        "description": "Syndrome du défilé thoracique, cervicalgie chronique du travailleur manuel\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_1221",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2311",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2343",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_1241",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796133589133",
        "title": "Extension thoracique et contrôle des habans postérieurs",
        "region": "cou",
        "description": "Hypercyphose dorsale avec retentissement cervical chronique\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2321",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2322",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_1311",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796133685041",
        "title": "Stabilité dynamique de la ceinture scapulaire et charge axiale",
        "region": "cou",
        "description": "Prévention des récidives de la cervicalgie, reprise d'activité soutenue\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            },
            {
                "exerciseId": "ex_3341",
                "type": "time",
                "sets": 4,
                "reps": 30,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2344",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_1231",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796138309755",
        "title": "Chaîne postérieure haute et contrôle du rachis cervico-dorsal",
        "region": "cou",
        "description": "Cervicalgie mécanique chronique, fatigue posturale prolongée",
        "exercises": [
            {
                "exerciseId": "ex_2122",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2342",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_1321",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_1211",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796138456841",
        "title": "Renforcement des abaisseurs scapulaires et décharge du trapèze supérieur",
        "region": "cou",
        "description": "Hypertonie chronique du trapèze supérieur, cervicalgie d'effort\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_1121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2362",
                "type": "reps",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2352",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_1231",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796138563300",
        "title": "Programme complet d'entretien et autonomie cervicale",
        "region": "cou",
        "description": "Entretien au long cours post-cervicalgie, prévention des récidives\navancé\nmodéré à difficile",
        "exercises": [
            {
                "exerciseId": "ex_1221",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_1311",
                "type": "reps",
                "sets": 4,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_2341",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_1241",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796203079427",
        "title": "Dérouille thoracique doux et respiration costale",
        "region": "dos",
        "description": "dorsalgie aigue, dorso-costalgie bénigne\nintial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 150,
                "rest": 0
            },
            {
                "exerciseId": "ex_2121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2141",
                "type": "time",
                "sets": 1,
                "reps": 120,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796203254106",
        "title": "Extension douce en décubitus ventral",
        "region": "dos",
        "description": "Dorsalgie macanique aigue, gêne interscapulare posturale",
        "exercises": [
            {
                "exerciseId": "ex_2212",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 20
            },
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796203337194",
        "title": "Mobilité rotatoire douce pour dorso-costalgie",
        "region": "dos",
        "description": "Dorso-costalgie unilatérale\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_2141",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 150,
                "rest": 0
            },
            {
                "exerciseId": "ex_2131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2142",
                "type": "reps",
                "sets": 3,
                "reps": 16,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796204228589",
        "title": "Déverrouillage de fin de journée",
        "region": "dos",
        "description": "Dorsalgie posturale, fatigue des érecteurs du rachis thoracique\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_3121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_3111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2141",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796204337348",
        "title": "Mobilité tridiemnsionnelle d rachis thoracique",
        "region": "dos",
        "description": "Dorsalgie subaigue, raideur thoracique globale\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2142",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796204442807",
        "title": "Ouverture thoracique et rétraction scapulaire au bâton",
        "region": "dos",
        "description": "Hypercyphose thoracique modérée, dorsalgie interscapulaire\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_2122",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_3121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796204553501",
        "title": "Équilibrage postural et mobilité dans la scoliose thoracique",
        "region": "dos",
        "description": "Scoliose thoracique\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_3121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_3132",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_3331",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796204674387",
        "title": "Rééducation de la chaîne postérieure haute à l'élastique",
        "region": "dos",
        "description": "Dorsalgie chronique, faiblesse des fixateurs de l'omoplate\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2341",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2331",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4211",
                "type": "reps",
                "sets": 4,
                "reps": 25,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796204799336",
        "title": "Mobilité thoraco-lombaire et glissement fascial global",
        "region": "dos",
        "description": "Dorso-costalgie récidivante, raideur thoracique post-traumatique bénigne\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_8211",
                "type": "reps",
                "sets": 3,
                "reps": 5,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796204923877",
        "title": "Renforcement pectoral et ouverture thoracique combinée",
        "region": "dos",
        "description": "Déséquilibre antéro-postérieur du tronc\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_2363",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2361",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2122",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796205022610",
        "title": "Extension thoracique active et contrôle des érecteurs",
        "region": "dos",
        "description": "Hypercyphose dorsale, dorsalgie chronique de maintien\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            },
            {
                "exerciseId": "ex_2321",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2212",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796205155783",
        "title": "Tirage horizontal et vertical pour la solidité dorsale",
        "region": "dos",
        "description": "Dorsalgie chronique, reprise d'efforts de traction et port de charge\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2141",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2343",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2351",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2334",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796205312803",
        "title": "Renforcement des fixateurs des omoplates avec haltères",
        "region": "dos",
        "description": "Scoliose thoracique stabilisée, fatigue interscapulaire à l'effort\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_3121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2344",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2332",
                "type": "reps",
                "sets": 6,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_4211",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796205439621",
        "title": "Stabilité anto-rotation et gainage thoraco-abdominal",
        "region": "dos",
        "description": "Scoliose thoracique, instabilité dynamique du tronc à la reprise sportive\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_3331",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3321",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3318",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 45,
                "rest": 45
            },
            {
                "exerciseId": "ex_4211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796209544964",
        "title": "Tirage à l'élastique et contrôle dorsal",
        "region": "dos",
        "description": "Dorsalgie mécanique récidivante\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2142",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2342",
                "type": "reps",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2331",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796209666992",
        "title": "Endurance posturale et transport de charge axial",
        "region": "dos",
        "description": "Prévention des récidives de dorsalgie, activité professionnelle exigeante\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_3341",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 40,
                "rest": 60
            },
            {
                "exerciseId": "ex_2341",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 20
            }
        ]
    },
    {
        "id": "prog_1796209908935",
        "title": "Déchargement et apaisement lombaire en douceur",
        "region": "lombaire",
        "description": "Lombalgie aigue non spécifique\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 150,
                "rest": 0
            },
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 20
            },
            {
                "exerciseId": "ex_2212",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 30
            },
            {
                "exerciseId": "ex_3131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796209986104",
        "title": "Glissement neural doux de la chaine sciatique",
        "region": "lombaire",
        "description": "sciatalgie, radiculalgie lombaire modérée\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_3191",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 20
            }
        ]
    },
    {
        "id": "prog_1796210116895",
        "title": "Déverrouillage matinal ou après station assise prolongée",
        "region": "lombaire",
        "description": "Lombalgie mécanique aigue, enraidissement lombaire\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_3131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6231",
                "type": "reps",
                "sets": 4,
                "reps": 25,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796210203803",
        "title": "Soulagement des tensions lombo-fessières et du psoas",
        "region": "lombaire",
        "description": "Lombalgie aigue avec contractures, raideur lombo-pelvienne\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 20
            },
            {
                "exerciseId": "ex_6221",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_6211",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_2121",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796210279486",
        "title": "Gainage doux en décharge",
        "region": "lombaire",
        "description": "Lombalgie aigue en voie d'apaisement\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_3317",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 20,
                "rest": 30
            },
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 20
            }
        ]
    },
    {
        "id": "prog_1796210380327",
        "title": "Contrôle moteur lombo-pelvien",
        "region": "lombaire",
        "description": "Lombalgie subaiguë, déficit du contrôle abdominal profond\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3311",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796210516127",
        "title": "Coordination diagonale et stabilité du tronc à 4 pattes",
        "region": "lombaire",
        "description": "Lombalgie subaigüe, instabilité fonctionnelle lombaire\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_6322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3331",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 20
            }
        ]
    },
    {
        "id": "prog_1796210623747",
        "title": "Souplesse de la chaine postérieure et du bassin",
        "region": "lombaire",
        "description": "Lombalgie subaigue liée à la raideur de la chaine postérieure\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_7221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6231",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6211",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796210709238",
        "title": "Mobilité thoraco-lombaire et glissement global",
        "region": "lombaire",
        "description": "Lombalgie subaigüe, raideur associée thoracique et de hanche\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_8211",
                "type": "reps",
                "sets": 3,
                "reps": 5,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796210788598",
        "title": "Neurodynamique et renforcement progressif fessier",
        "region": "lombaire",
        "description": "Sciatalgie subaigüe\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_3191",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3331",
                "type": "reps",
                "sets": 3,
                "reps": 8,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796210886362",
        "title": "Gainage frontal et latéral progressif",
        "region": "lombaire",
        "description": "Lombalgie chronique stabilisée\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_3317",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3324",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 20,
                "rest": 30
            },
            {
                "exerciseId": "ex_3311",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 20
            }
        ]
    },
    {
        "id": "prog_1796211002614",
        "title": "Charnière de hanche au bâton",
        "region": "lombaire",
        "description": "Lombalgie mécanique récidivante, apprentissage du verrouillage lombaire lors des flexions du tronc\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_3112",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796212385573",
        "title": "Gainage complet et anti-rotation du tronc",
        "region": "lombaire",
        "description": "Lombalgie chronique, préparation à la reprise sportive ou aux efforts asymétriques\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_3318",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 45,
                "rest": 45
            },
            {
                "exerciseId": "ex_3324",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3321",
                "type": "reps",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3331",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796213601339",
        "title": "Renforcement fessier unilatéral et stabilité pelvienne",
        "region": "lombaire",
        "description": "Lombalgie associée à une faiblesse fessière ou un déhanché à la marche/course\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_6324",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3324",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3311",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796213678906",
        "title": "Chaine postérieure et tirage horizontal avec contrôle lombaire",
        "region": "lombaire",
        "description": "Lombalgie chronique stabilisée, renforcement de la sangle postérieure\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_6326",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2342",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_3331",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796213790595",
        "title": "Extension lombaire contrôlée et chaine postérieure au sol",
        "region": "lombaire",
        "description": "Lombalgie chronique, déficit d'endurance des extenseurs du tronc\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_3221",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2322",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6324",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 20
            }
        ]
    },
    {
        "id": "prog_1796213883924",
        "title": "Transfert de charge et gainage dynamique de la marche",
        "region": "lombaire",
        "description": "Lombalgie mécanique chronique, port et transport de charge\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_3341",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 40,
                "rest": 60
            },
            {
                "exerciseId": "ex_2332",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_3318",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 40,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796214002190",
        "title": "Renforcement lourd de la charnière lombo-pelvienne et des fessiers",
        "region": "lombaire",
        "description": "Consolidation post-lombalgie, reprise du travail physique ou de la musculation\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            },
            {
                "exerciseId": "ex_6325",
                "type": "reps",
                "sets": 4,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_6327",
                "type": "reps",
                "sets": 3,
                "reps": 8,
                "duration": 30,
                "rest": 90
            }
        ]
    },
    {
        "id": "prog_1796214099393",
        "title": "Contrôle dynamique des abdominaux en chaine ouverte et fermée",
        "region": "lombaire",
        "description": "Lombalgie chronique stabilisée, reprise d'efforts abdominaux exigeants\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_3311",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3318",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 45,
                "rest": 45
            },
            {
                "exerciseId": "ex_3323",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796214204725",
        "title": "Programme complet d'entretien lombaire et prévention des récidives",
        "region": "lombaire",
        "description": "Entretien au long cours post-lombalgie, prévention des récidives",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_3331",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3318",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796216002558",
        "title": "Dérouillage articulaire doux et décharge de hanche",
        "region": "hanche",
        "description": "Poussée douloureuse de hanche, raideur matinale\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_6221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_6241",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796216081577",
        "title": "Éveil fessier sans compression latérale",
        "region": "hanche",
        "description": "Tendinopathie des fessiers, douleur trochantérienne modérée\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6322",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_3211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 20
            }
        ]
    },
    {
        "id": "prog_1796216142711",
        "title": "Relâchement doux du piriforme et des fessiers",
        "region": "hanche",
        "description": "Syndrome du pirifome\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_6231",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_6221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796216214525",
        "title": "Apaisement antérieur et latéral de hanche en douceur",
        "region": "hanche",
        "description": "Raideur antérieure de hanche, irritation du psoas ou des adducteurs\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_6211",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_6241",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796216288464",
        "title": "Contrôle axial doux et décharge en fin de journée",
        "region": "hanche",
        "description": "Douleur mécanique de hanche post-station assise ou piétinement\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_6321",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6311",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796222659051",
        "title": "Mobilité globale lombo-pelvienne",
        "region": "hanche",
        "description": "Raideur de hanche subaigue, conflit fémoro-acétabulaire hors phase douloureuse\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_8211",
                "type": "reps",
                "sets": 3,
                "reps": 5,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6231",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6211",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796222740385",
        "title": "Renforcement des abducteurs et contrôle du bassin",
        "region": "hanche",
        "description": "Tendinopathie du moyen fessier, déficit d'abduction de hanche\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6332",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796222826488",
        "title": "Travail des fléchisseurs et extenseurs de hanche",
        "region": "hanche",
        "description": "Déficit de contrôle moteur de hanche\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_6311",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6321",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6331",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796222928740",
        "title": "Stabilité latérale et gainage pelvien progressif",
        "region": "hanche",
        "description": "Instabilité latérale du bassin, tendinopathie fessière\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_3324",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 30
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6231",
                "type": "time",
                "sets": 4,
                "reps": 30,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796223010914",
        "title": "Charnière de hanche et contrôle de la châine postérieure",
        "region": "hanche",
        "description": "Raideur lombo-pelvienne, apprentissage de la charnière de hanche\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_3112",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6241",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6211",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796223107848",
        "title": "Souplesse complète des muscles péri-articulaires de hanche",
        "region": "hanche",
        "description": "Raideur globale de hanche\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_6221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6231",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6241",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6211",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_3131",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796223164685",
        "title": "Coordination diagonale et extension de hanche contrôlée",
        "region": "hanche",
        "description": "Déficit de coordination lombo-pelvienne\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_3331",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796223242027",
        "title": "Stabilité unilatérale du bassin et renforcement fessier",
        "region": "hanche",
        "description": "Tendinopathie fessière en consolidation, déhanché à la marche ou la course\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_6324",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3324",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6331",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796223318343",
        "title": "Renforcement bilatéral et unilatéral en appui",
        "region": "hanche",
        "description": "Reprise de charge sur la hanche, déficit de force des extenseurs et abducteurs de hanche\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_7314",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7318",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_6324",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796223411725",
        "title": "Chaine postérieure et tirage de hanche à l'élastique",
        "region": "hanche",
        "description": "Reprise d'efforts de traction de hanche\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_6326",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_6332",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6241",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796223500477",
        "title": "Charge lourde de la chaîne postérieure",
        "region": "hanche",
        "description": "Consolidation post-lésion musculaire ou tendineuse de hanche, reprise sportive exigeante\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_8211",
                "type": "reps",
                "sets": 2,
                "reps": 4,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6325",
                "type": "reps",
                "sets": 4,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_6327",
                "type": "reps",
                "sets": 3,
                "reps": 8,
                "duration": 30,
                "rest": 90
            }
        ]
    },
    {
        "id": "prog_1796223577030",
        "title": "Fentes lestées et stabilité dynamique de la hanche",
        "region": "hanche",
        "description": "Préparation à la course, aux changements d'appuis, aux sports de pivot\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_7319",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7315",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_3324",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796223646512",
        "title": "Squat lourd et contrôle de l aprofondeur de hanche",
        "region": "hanche",
        "description": "Consolidation de hanche, squat profond sous charge\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_6211",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_7317",
                "type": "reps",
                "sets": 4,
                "reps": 8,
                "duration": 30,
                "rest": 90
            },
            {
                "exerciseId": "ex_6324",
                "type": "reps",
                "sets": 3,
                "reps": 8,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796223731267",
        "title": "Endurance et stabilité de la ceinture pelvienne",
        "region": "hanche",
        "description": "Lombalgie, douleur de hanche associée à la marche prolongée et aux efforts asymétriques\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_3341",
                "type": "reps",
                "sets": 3,
                "reps": 40,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_6324",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3324",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796223829646",
        "title": "Programme complet d'entretien de la hanche et prévention des récidives",
        "region": "hanche",
        "description": "Entretien au long cours de la hanche, prévention des tendinopathies et raideurs\navancé\nmodéré à difficile",
        "exercises": [
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6332",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7316",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_6221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6231",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796227707179",
        "title": "Réveil musculaire doux de la cuisse et du genou",
        "region": "jambe",
        "description": "Gonalgie mécanique aigüe, enraidissement du genou\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_7311",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_7321",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_7212",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_7221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796227796774",
        "title": "Décharge isométrique et souplesse du triceps",
        "region": "jambe",
        "description": "Tendinopathie calcanéenne débutante\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_7231",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_7331",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796227882877",
        "title": "Éveil doux de la cheville et du pied en appui contrôlé",
        "region": "jambe",
        "description": "Entorse de cheville subaigue, raideur de cheville\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_7331",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_7231",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_7321",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796227957888",
        "title": "Soulagement des tensions antérieures et postérieures de la cuisse",
        "region": "jambe",
        "description": "Contractures légères de la cuisse, gêne fémoro-patellaire modérée\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_7211",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_7221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796228050227",
        "title": "Décharge articulaire du genou en fin de journée",
        "region": "jambe",
        "description": "Syndrome fémoro-patellaire modéré\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_7311",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_7213",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_7221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796228133300",
        "title": "Contrôle du quadriceps et des ischio-jambiers à l'élastique",
        "region": "jambe",
        "description": "Syndrome fémoro-patellaire, faiblesse musculaire de la cuisse\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_7312",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7322",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7211",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_7221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796228211789",
        "title": "Isométrie du quadriceps et réveil du tronc inférieur",
        "region": "jambe",
        "description": "Tendinopathie patellaire ou quadricipitale, gonalgie à la descente d'escaliers\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_7310",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7212",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796228279173",
        "title": "Travail analytique du genou",
        "region": "jambe",
        "description": "Rééducation du genou (ménisque, entorse, syndrome fémoro-patellaire)\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_7313",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7321",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796228353518",
        "title": "Renforcement du triceps sural et stabilité du pied",
        "region": "jambe",
        "description": "Instabilité chronique modérée de cheville, tendinopathie calcanéenne\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_7331",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_6331",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7231",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796228447301",
        "title": "Squat assisté et contrôle des axes du membres inférieur",
        "region": "jambe",
        "description": "Déficit du contrôle dynamique du genou\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_7316",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_6323",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7211",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_7231",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796386237608",
        "title": "Mobilité globale du membre inférieur et souplesse articulaire",
        "region": "jambe",
        "description": "Raideur des chaines antérieure et postérieure, reprise de mobilité\nintermédaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_8211",
                "type": "reps",
                "sets": 3,
                "reps": 5,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_7213",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_7221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_7231",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796386333442",
        "title": "Endurance des extenseurs de cuisse et du bassin",
        "region": "jambe",
        "description": "Rééducation de cuisse ou genou subaigue, préparation aux efforts prolongés en charge",
        "exercises": [
            {
                "exerciseId": "ex_7310",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 40,
                "rest": 45
            },
            {
                "exerciseId": "ex_7314",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_6324",
                "type": "reps",
                "sets": 3,
                "reps": 8,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796386559387",
        "title": "Renforcement excentrique et lourd du triceps sural",
        "region": "jambe",
        "description": "Tendinopathie calcanéenne, reprise de la course et des sauts\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_7333",
                "type": "reps",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_6324",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7231",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796386628649",
        "title": "Fentes et renforcement fonctionnel des cuisses et fessiers",
        "region": "jambe",
        "description": "Reprise d'activité sportive après pathologie du genou ou de la cuisse\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_7318",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7314",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7331",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796386704111",
        "title": "Fentes lestées aux haltères et stabilité de l'appui",
        "region": "jambe",
        "description": "Consolidation du genou, déficit unilatéral des cuisses et mollets\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_7319",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7315",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7332",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796386788576",
        "title": "Charge lourde bilatérale à la barre",
        "region": "jambe",
        "description": "Renforcement avancé des cuisses et fessiers, retour au terrain ou au travail physique\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_7314",
                "type": "reps",
                "sets": 2,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7317",
                "type": "reps",
                "sets": 4,
                "reps": 8,
                "duration": 30,
                "rest": 90
            },
            {
                "exerciseId": "ex_6327",
                "type": "reps",
                "sets": 3,
                "reps": 8,
                "duration": 30,
                "rest": 90
            }
        ]
    },
    {
        "id": "prog_1796386871641",
        "title": "Contrôle unilatéral du bassin et du genou",
        "region": "jambe",
        "description": "Prévention des récidives de gonalgie, instabilité latérale du membre inférieur\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_6324",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_3324",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_7318",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 60
            }
        ]
    },
    {
        "id": "prog_1796386947683",
        "title": "Chaine antérieure et postérieure à la poulie et sur escalier",
        "region": "jambe",
        "description": "Consolidation post-lésion de cuisse ou de genou\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_7313",
                "type": "reps",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7333",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            }
        ]
    },
    {
        "id": "prog_1796387019766",
        "title": "Endurance et tolérance à la charge du membre inférieur",
        "region": "jambe",
        "description": "Reprise de la course à pied, de la randonnée, des efforts prolongés\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_7315",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7333",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_3341",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 40,
                "rest": 60
            }
        ]
    },
    {
        "id": "prog_1796387122399",
        "title": "Programme complet d'entretien des membres inférieurs",
        "region": "jambe",
        "description": "Entretien au long cours, prévention des blessures et raideurs\navancé\nmodéré à difficile",
        "exercises": [
            {
                "exerciseId": "ex_7314",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7318",
                "type": "reps",
                "sets": 3,
                "reps": 8,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_7331",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_7211",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_7231",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796387394036",
        "title": "Pendulaire et déverrouillage doux de l'épaule",
        "region": "epaule",
        "description": "Poussée douloureuse d'épaule, conflit sous-acromial aigu ou capsulite débutante\nintial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_4111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 150,
                "rest": 0
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4121",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_4131",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 20,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796387486469",
        "title": "Éveil isométrique douc des rotateurs internes",
        "region": "epaule",
        "description": "Tendinopathie de la coiffe des rotateurs en phase aigue, douleur à l'élévation active\nintial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_4111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4321",
                "type": "reps",
                "sets": 4,
                "reps": 8,
                "duration": 30,
                "rest": 20
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796387578253",
        "title": "Flexion assistée au bâton en position asslongée",
        "region": "epaule",
        "description": "Raideur d'épaule, capsulite rétractile ou raideur post-immobilisation\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_4121",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796387650647",
        "title": "Rotation externe douce au bâton",
        "region": "epaule",
        "description": "Raideur en rotation externe d'épaule, gêne capsulaire antérieure modérée\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_4111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4141",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796387741469",
        "title": "Décharge cervico-scapulaire et relâchement antérieur",
        "region": "epaule",
        "description": "Douleur acromio-claviculaire légère, tension pectorale et trapézienne associée à une gêne d'épaule\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_4211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_1112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796388735676",
        "title": "Récupération d'amplitude au bâton",
        "region": "epaule",
        "description": "Capsulite rétractile, raideur gléno-humérale subaigue\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_4121",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4141",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4143",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796388809592",
        "title": "Contrôle des rotateurs externes et des fixateurs de l'omoplate",
        "region": "epaule",
        "description": "Tendinopathie de la coiffe des rotateurs, conflit sous-acromial subaigu\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_4322",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2122",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796388887850",
        "title": "Travail à l'élastique pour la stabilité de la ceinture scapulaire",
        "region": "epaule",
        "description": "Dyskinésie scapulaire légère, déficit d'endurance des muscles scapulo-thoraciques\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_2341",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4311",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2361",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796388975923",
        "title": "Flexion au bâton et contrôle thoraco-scapulaire",
        "region": "epaule",
        "description": "Raideur d'épaule en élévation, récupération fonctionnelle subaigue\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_4122",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_2111",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2363",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796389046716",
        "title": "Élévation analytique contrôlée aux haltères",
        "region": "epaule",
        "description": "Tendinopathie de la coiffe des rotateurs, faiblesse deltoïdienne modérée\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_4313",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4312",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796389110929",
        "title": "Amplitude en position R3 et ouverture postérieure",
        "region": "epaule",
        "description": "Raideur capsulaire postérieure\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_4142",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4143",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4211",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796389182085",
        "title": "Chaine postérieure haute et poussée douce",
        "region": "epaule",
        "description": "Épaule instable ou douloureuse à l'effort modérén rééquilibrage antéro-postérieur\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_2331",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2363",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796395174867",
        "title": "Renforcement complet de la chaine scapulaire des rotateurs",
        "region": "epaule",
        "description": "Tendinopathie de la coiffe des rotateurs, prévention des récidives\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_4322",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2331",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4312",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2342",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            }
        ]
    },
    {
        "id": "prog_1796395270433",
        "title": "Tirage et poussée sur poulie pour la stabilité dynamique",
        "region": "epaule",
        "description": "Rééducation avancée d'épaule\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2343",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2334",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2311",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2362",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796395348475",
        "title": "Extension thoracique active et contrôle des fixateurs scapulaires au sol",
        "region": "epaule",
        "description": "Épaule projetée vers l'avant, déficit d'endurance des trapèzes moyens et inférieurs\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2321",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 6,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796395414277",
        "title": "Pompes au sol et gainage scapulo-thoracique",
        "region": "epaule",
        "description": "Consolidation d'épaule, reprise des appuis\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_4122",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_2364",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_4322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796395502702",
        "title": "Tirage horizontal et poussée avec barre",
        "region": "epaule",
        "description": "Reprise d'efforts lourds du membre supérieur, renforcement global de l'épaule et du tronc supérieur\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2332",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2365",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 90
            },
            {
                "exerciseId": "ex_4314",
                "type": "reps",
                "sets": 3,
                "reps": 8,
                "duration": 30,
                "rest": 90
            }
        ]
    },
    {
        "id": "prog_1796395585536",
        "title": "Stabilité de la ceinture scapulaire lors du transport de charge",
        "region": "epaule",
        "description": "Rééducation fonctionnelle d'épaule, porte de charge et stabilité en appui\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_3341",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 40,
                "rest": 60
            },
            {
                "exerciseId": "ex_2344",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_4312",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            }
        ]
    },
    {
        "id": "prog_1796395673982",
        "title": "Traction et contrôle scapulaire",
        "region": "epaule",
        "description": "Reprise de sports de lancer, de raquette, de natation ou de grimpe\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2351",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2352",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4322",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796395809819",
        "title": "Programme complet d'entretien de l'épaule et prévention des récidives",
        "region": "epaule",
        "description": "Entretien au long cours de l'épaule, prévention des tendinopathies et raideurs\navancé\nmodéré à difficile",
        "exercises": [
            {
                "exerciseId": "ex_4122",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_4322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_2341",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_4221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_4211",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796395981102",
        "title": "Glissement neural doux et décharge du membre supérieur",
        "region": "bras",
        "description": "Paresthésies ou irritation nerveuse du membre supérieur, douleur diffus du coude\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_1191",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1193",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1192",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 120,
                "rest": 0
            },
            {
                "exerciseId": "ex_5221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796396081841",
        "title": "Éveil élastique douc des épicondyliens latéraux",
        "region": "bras",
        "description": "Épicondylalgie latérale aigüe, tendinopathie des extenseurs du poignet\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_5341",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1193",
                "type": "reps",
                "sets": 2,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796396147955",
        "title": "Éveil élastique douc des épicondyliens médiaux",
        "region": "bras",
        "description": "Épicondylalgie médiale aigüe\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_5331",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_5221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_4112",
                "type": "time",
                "sets": 1,
                "reps": 12,
                "duration": 90,
                "rest": 0
            }
        ]
    },
    {
        "id": "prog_1796396206528",
        "title": "Dérouillage doux du bras et du coude sans charge lourde",
        "region": "bras",
        "description": "Raideur légère du coude, gêne du bras après effort\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_5221",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 25,
                "rest": 15
            },
            {
                "exerciseId": "ex_5311",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_5321",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796396288306",
        "title": "Décharge articulaire et appui doux contre le mur",
        "region": "bras",
        "description": "Sensibilité du coude ou du poignet lors des appuis, appréhension à l'extension du coude\ninitial\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_2363",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1191",
                "type": "reps",
                "sets": 2,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1193",
                "type": "reps",
                "sets": 2,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_1192",
                "type": "reps",
                "sets": 2,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_5221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 25,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796396356649",
        "title": "Renforcement progressif des épicondyliens latéraux à l'haltère",
        "region": "bras",
        "description": "Épicondylalgie latérale subaigüe\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_5342",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5343",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796396431776",
        "title": "Renforcement progressif des épicondyliens médiaux à l'haltère",
        "region": "bras",
        "description": "Épicondylalgie médiale subaigüe, rééducation des fléchisseurs du poignet et de la main\nintermédiaire\nfacile",
        "exercises": [
            {
                "exerciseId": "ex_5332",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5343",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_1191",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            }
        ]
    },
    {
        "id": "prog_1796396508694",
        "title": "Pronosupination et équilbre fléchisseurs-extenseurs du poignet",
        "region": "bras",
        "description": "Raideur en pronosupination, récupération fonctionnelle du coude et du poignet après entorse ou immobilisation\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_5343",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5331",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5341",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796396576046",
        "title": "Biceps et triceps en résistance modérée à l'élastique",
        "region": "bras",
        "description": "Faiblesse musculaire du bras, récupération post-lésion musculaire ou tendineuse du coude\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_5311",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5321",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796396630584",
        "title": "Contrôle analytique du biceps et du coude avec haltère",
        "region": "bras",
        "description": "Tendinopathie du long biceps ou récupération de flexion du coude\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_5312",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5315",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5343",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796396685310",
        "title": "Extension du coude et contrôle du triceps à l'haltère",
        "region": "bras",
        "description": "Récupération d'extension du coude, tendinopathie tricipitale\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_5322",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796396752320",
        "title": "Préhension et stabilité de la ceinture scapulaire en charge légère",
        "region": "bras",
        "description": "Douleur de coude ou de l'avant-bras liée au port de charge, reprise progressive de la préhension\nintermédiaire\nmodéré",
        "exercises": [
            {
                "exerciseId": "ex_3341",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5341",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5331",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796396826158",
        "title": "Renforcement tendineux lourd des épicondyliens et pronosupination",
        "region": "bras",
        "description": "Épicondylalgie latérale ou médiale chronique en consolidation, reprise de gestes répétitifs de la main et de l'avant-bras\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_5342",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_5332",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_5343",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796396893501",
        "title": "Force des fléchisseurs et extenseurs du coude sur poulie",
        "region": "bras",
        "description": "Consolidation post-lésion du coude ou du bras, renforcement analytique à charge constante\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_5313",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_5324",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_5342",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796397393389",
        "title": "Renforcement bilatéral du bras avec poids",
        "region": "bras",
        "description": "Reprise d'effort de traction et d'extension du coude, prévention des récidives tendineuses du bras\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_5314",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_5323",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_5315",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796397467452",
        "title": "Endurance de poignet, transport de charge et poussée au sol",
        "region": "bras",
        "description": "Reprise de travail manuel, de manutention ou de sport d'appui ou de raquette\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_3341",
                "type": "time",
                "sets": 3,
                "reps": 12,
                "duration": 40,
                "rest": 60
            },
            {
                "exerciseId": "ex_2364",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_5342",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796397567296",
        "title": "Tirage et poussée au poids du corps pour la force du membre supérieur",
        "region": "bras",
        "description": "Consolidation avancée du coude et de l'épaule, reprise de la gymnastique ou des sports de traction\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_2353",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_2354",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 90
            },
            {
                "exerciseId": "ex_5325",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 90
            },
            {
                "exerciseId": "ex_5221",
                "type": "time",
                "sets": 4,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_1796397630937",
        "title": "Dips sur banc et extension dynamique du coude",
        "region": "bras",
        "description": "Reprise des appuis postérieurs et de l'extension du coude sous charge corporelle\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_5322",
                "type": "reps",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5325",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_5332",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796397709463",
        "title": "Chaine complète bras, avant-bras et ceinture scapulaire",
        "region": "bras",
        "description": "Prévention des récidives d'épicondylalgie et de tendinopathie du coude chez le sportif ou le travailleur manuel\navancé\ndifficile",
        "exercises": [
            {
                "exerciseId": "ex_5312",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 60
            },
            {
                "exerciseId": "ex_5321",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5342",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5332",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            }
        ]
    },
    {
        "id": "prog_1796397783798",
        "title": "Programme complet d'entretien du coude, du poignet et de la main",
        "region": "bras",
        "description": "Entretien au long cours après une pathologie du coude, du poignet ou de la main\navancé\nmodéré à difficile",
        "exercises": [
            {
                "exerciseId": "ex_1191",
                "type": "reps",
                "sets": 3,
                "reps": 10,
                "duration": 30,
                "rest": 30
            },
            {
                "exerciseId": "ex_5343",
                "type": "reps",
                "sets": 3,
                "reps": 12,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5341",
                "type": "reps",
                "sets": 3,
                "reps": 15,
                "duration": 30,
                "rest": 45
            },
            {
                "exerciseId": "ex_5221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    },
    {
        "id": "prog_7000",
        "title": "Mobilité lombo-pelvienne",
        "region": "lombaire",
        "description": "Entretien de la souplesse lombaire et pelvienne hors lombalgie\nPrévention des récidives",
        "exercises": [
            {
                "exerciseId": "ex_3212",
                "type": "reps",
                "sets": 1,
                "reps": 10,
                "duration": 10,
                "rest": 0
            },
            {
                "exerciseId": "ex_2131",
                "type": "reps",
                "sets": 1,
                "reps": 10,
                "duration": 30,
                "rest": 0
            },
            {
                "exerciseId": "ex_2141",
                "type": "reps",
                "sets": 1,
                "reps": 10,
                "duration": 30,
                "rest": 0
            },
            {
                "exerciseId": "ex_6211",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_6231",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            },
            {
                "exerciseId": "ex_7221",
                "type": "time",
                "sets": 2,
                "reps": 12,
                "duration": 30,
                "rest": 15
            }
        ]
    }
];
